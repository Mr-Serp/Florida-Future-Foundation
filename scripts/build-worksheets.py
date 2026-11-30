"""Build individual printable worksheets from the site curriculum.

Requires Node.js, pdfLaTeX with AMS packages, and PyMuPDF. Install KaTeX for web previews or set KATEX_MODULE.
Run with: python scripts/build-worksheets.py
"""
from concurrent.futures import ThreadPoolExecutor
import json
import os
from pathlib import Path
import re
import subprocess
import sys
from tempfile import TemporaryDirectory

import fitz

ROOT = Path(__file__).resolve().parents[1]
TEXT = str.maketrans({
    "\\": r"\textbackslash{}", "&": r"\&", "%": r"\%", "$": r"\$",
    "#": r"\#", "_": r"\_", "{": r"\{", "}": r"\}",
    "~": r"\textasciitilde{}", "^": r"\textasciicircum{}",
    "–": "-", "—": "-", "·": r"\textperiodcentered{}", "’": "'",
})
SUB = dict(zip("₀₁₂₃₄₊ₙₚₜᵢᵣᵥ", "01234+nptirv"))
SUP = dict(zip("¹²³⁴⁵⁶⁸⁻ⁿᵀᵃᵈᵖᵗʳ", "1234568-nTadptr"))
SUP.update({"†": r"\dagger", "ᵞ": r"\gamma"})
GREEK = dict(zip(
    "ΓΔΦΩαβγδεθκλμνξπρσφχψω",
    "Gamma Delta Phi Omega alpha beta gamma delta epsilon theta kappa lambda mu nu xi pi rho sigma phi chi psi omega".split(),
))
SYMBOLS = {
    "ℏ": r"\hbar", "ℒ": r"\mathcal{L}", "𝐱": r"\mathbf{x}", "→": r"\to",
    "∂": r"\partial", "∇": r"\nabla", "∑": r"\sum", "−": "-", "∞": r"\infty",
    "∫": r"\int", "≈": r"\approx", "≠": r"\ne", "≤": r"\le", "≥": r"\ge", "↦": r"\mapsto",
    "⟨": r"\langle", "⟩": r"\rangle", "×": r"\times", "′": "'",
    "ẋ": r"\dot{x}",
}
SYMBOLS.update({char: "\\" + name for char, name in GREEK.items()})
OPERATORS = {"exp", "sin", "cos", "ln", "diag", "tr", "det", "min", "max", "div", "curl"}
# These expressions need context that the Unicode shorthand does not encode.
EXACT = {
    "d(x³)/dx": r"\frac{\mathrm{d}(x^3)}{\mathrm{d}x}",
    "dr/dt": r"\frac{\mathrm{d}r}{\mathrm{d}t}",
    "dE/dJ": r"\frac{\mathrm{d}E}{\mathrm{d}J}",
    "dM/dt = −k/M²": r"\frac{\mathrm{d}M}{\mathrm{d}t}=-\frac{k}{M^2}",
    "(x²−1)/(x−1)": r"\frac{x^2-1}{x-1}",
    "1/[(x+1)(x+2)]": r"\frac{1}{(x+1)(x+2)}",
    "−(1 + 2Φ)": r"-(1+2\Phi)",
    "3ℏω": r"3\hbar\omega",
    "[1,∞)": r"[1,\infty)",
    "∫dᵈk/(k² + m²)²": r"\int \frac{\mathrm{d}^d k}{(k^2+m^2)^2}",
    "F = am²/2 + bm⁴/4": r"F=am^{2}/2+bm^{4}/4",
    "K′ = ½ ln cosh(2K)": r"K'=\tfrac12\ln\cosh(2K)",
    "μ dg/dμ = b g³": r"\mu\,\mathrm{d}g/\mathrm{d}\mu=bg^3",
    "Dμ = ∂μ − igAμ": r"D_\mu=\partial_\mu-igA_\mu",
    "ε δf(r; M,Q)": r"\epsilon\,\delta f(r; M,Q)",
    "εδf(r; M,Q)": r"\epsilon\,\delta f(r; M,Q)",
    "dF=−S dT−P dV": r"\mathrm{d}F=-S\,\mathrm{d}T-P\,\mathrm{d}V",
    "dM = T dS": r"\mathrm{d}M=T\,\mathrm{d}S",
    "∑nxⁿ": r"\sum n x^n",
    "y′=−ky": r"y'=-ky",
    "y′+2y=sin t": r"y'+2y=\sin t",
    "Q = ln q": r"Q=\ln q",
    "ψ(x)=A sin(πx/L)": r"\psi(x)=A\sin(\pi x/L)",
    "[a, a†] = 1": r"[a,a^\dagger]=1",
    "PVᵞ=constant": r"PV^\gamma=\mathrm{constant}",
    "ωz σz": r"\omega_z\sigma_z",
    "ωx σx": r"\omega_x\sigma_x",
    "ωz": r"\omega_z", "ωx": r"\omega_x",
    "σx": r"\sigma_x", "σy": r"\sigma_y", "σz": r"\sigma_z",
    "Γʳₜₜ": r"\Gamma^r_{tt}", "Γᵗₜᵣ": r"\Gamma^t_{tr}",
    "ℒᵢₙₜ": r"\mathcal{L}_{\mathrm{int}}",
    "Cμνρσ Fμν Fρσ": r"C_{\mu\nu\rho\sigma}F^{\mu\nu}F^{\rho\sigma}",
    "Fμν F^μν": r"F_{\mu\nu}F^{\mu\nu}",
    "Fμν": r"F_{\mu\nu}", "qμ Jμ": r"q_\mu J^\mu",
    "Aμ": r"A_\mu", "Dμ": r"D_\mu", "∂μ": r"\partial_\mu",
    "ket(00)": r"\lvert 00\rangle", "ket(11)": r"\lvert 11\rangle",
    "|00⟩": r"\lvert 00\rangle", "|11⟩": r"\lvert 11\rangle",
    "⟨0|x(t)x(0)|0⟩": r"\langle 0\lvert x(t)x(0)\rvert 0\rangle",
    "2×2": r"2\times 2", "∫₁^∞": r"\int_1^\infty", "∫₀¹": r"\int_0^1",
    "CFF": r"CFF", "PVᵞ": r"PV^\gamma",
}
EXACT_START = re.compile("|".join(map(re.escape, sorted(EXACT, key=len, reverse=True))))
GLYPHS = "".join(SYMBOLS) + "".join(SUB) + "".join(SUP) + "√"
# Treat words, whitespace and math punctuation as tokens so that prose between
# expressions is never swallowed by a permissive math regular expression.
TOKEN = re.compile(rf"(?:{EXACT_START.pattern})|[a-zA-Z]+|\d+(?:\.\d+)?|\s+|[{re.escape(GLYPHS)}]|.")
MATH_PUNCT = set("()[]{},.;:/=+*^<>|")
SIGNALS = set(GLYPHS) | set("=+^<>|")
BARE_MATH = re.compile(r"\b(?:d[A-Za-z]/d[A-Za-z]|d[A-Z]{1,2}|[a-zA-Z]{1,2}\([a-zA-Z]\))\b")


def tex_math(value):
    """Convert one already-isolated expression to LaTeX math."""
    if not value:
        return ""
    exact = EXACT_START.match(value)
    if exact:
        return EXACT[exact[0]] + " " + tex_math(value[exact.end():])

    char, rest = value[0], value[1:]
    if char == "′":
        return "'" + tex_math(rest)
    if char in SUB or char in SUP:
        mapping = SUB if char in SUB else SUP
        end = next((i for i, glyph in enumerate(value) if glyph not in mapping), len(value))
        script = "_" if char in SUB else "^"
        return script + "{" + "".join(mapping[glyph] for glyph in value[:end]) + "}" + tex_math(value[end:])
    if char == "√":
        radicand = re.match(r"\([^()]*\)|[A-Za-z0-9]", rest)
        if radicand:
            body = radicand[0].removeprefix("(").removesuffix(")")
            return r"\sqrt{" + tex_math(body) + "}" + tex_math(rest[radicand.end():])
        return r"\surd " + tex_math(rest)
    operator = re.match(r"[a-zA-Z]+", value)
    if operator and operator[0] in OPERATORS:
        return r"\operatorname{" + operator[0] + "}" + tex_math(value[operator.end():])
    # Explicit powers in the original ASCII notation may contain a signed term.
    if char == "^":
        exponent = re.match(rf"[−-]?[A-Za-z0-9{re.escape(''.join(GREEK))}]", rest)
        if exponent:
            return "^{" + tex_math(exponent[0]) + "}" + tex_math(rest[exponent.end():])
    return (SYMBOLS[char] + " " if char in SYMBOLS else char) + tex_math(rest)


def segments(text):
    """Return prose and LaTeX math segments while preserving the wording."""
    words = TOKEN.findall(text)
    output = []
    start = 0
    while start < len(words):
        word = words[start]
        if word in {".", ",", ";", ":", "/"} or word.isspace() or not math_token(word):
            output.append((False, word))
            start += 1
            continue
        end = start + 1
        while end < len(words):
            candidate = words[end]
            if candidate.isspace():
                following = words[end + 1] if end + 1 < len(words) else ""
                previous = words[end - 1]
                if not math_token(following) or not (
                    previous in SIGNALS or following in SIGNALS
                    or previous.isalpha() and following[:1] in GREEK
                    or following.startswith(("σ", "ω")) and previous in EXACT
                    or previous in OPERATORS and len(following) == 1
                    or previous in {",", "(", "/", ")", "]"} and following not in {"a", "A", "I"}
                ):
                    break
            elif not math_token(candidate):
                break
            end += 1
        while end > start + 1 and words[end - 1] in {".", ",", ";", ":", " ", "("}:
            end -= 1
        span = "".join(words[start:end])
        # Only enclose complete signatures, keeping prose punctuation outside.
        for opening, closing in (("(", ")"), ("[", "]")):
            while span.endswith(closing) and span.count(closing) > span.count(opening) and not span.startswith("["):
                end -= 1
                span = "".join(words[start:end])
        if end <= start:
            output.append((False, word))
            start += 1
            continue
        meaningful = (
            span in EXACT or any(ch in SIGNALS for ch in span)
            or BARE_MATH.search(span)
            or re.search(r"[A-Za-z][(][A-Za-z0-9].*[)]", span)
            or len(span) == 1 and span.isalpha() and span not in {"a", "A", "I"}
        )
        if meaningful and span not in {"+", "−", "|", "×", "/"}:
            output.append((True, tex_math(span)))
        elif span == "−":
            output.append((True, "-"))
        else:
            output.append((False, span))
        start = end
    return output


def typeset(text):
    return "".join(r"\(" + value + r"\)" if math else value.translate(TEXT)
                   for math, value in segments(text))


def build_web_previews(data):
    prompts = {}
    for courses in data.values():
        for course in courses:
            for prompt in course["diagnostic"]:
                prompts[prompt] = segments(prompt)
            for week in course["problemSets"]:
                for _, prompt in week["problems"]:
                    prompts[prompt] = segments(prompt)
    exam_sources = [ROOT / "dist" / f"{group}-exams.js" for group in ("catalog", "module")]
    exams = json.loads(subprocess.check_output([
        "node", "-e",
        """const fs=require('node:fs');
           const vm=require('node:vm');
           const context=vm.createContext({});
           for (const path of process.argv.slice(1)) vm.runInContext(fs.readFileSync(path, 'utf8'), context);
           process.stdout.write(vm.runInContext('JSON.stringify({...catalogExams,...moduleExams})', context));""",
        *exam_sources,
    ]))
    for exam in exams.values():
        for prompt in exam["prompts"]:
            prompts[prompt] = segments(prompt)
    subprocess.run(
        ["node", ROOT / "scripts" / "build-worksheet-previews.mjs",
         os.environ.get("KATEX_MODULE", "katex")],
        input=json.dumps(prompts), text=True, check=True,
    )


def math_token(word):
    if not word:
        return False
    if word in EXACT:
        return True
    if len(word) == 1 and (word in GLYPHS or word in MATH_PUNCT):
        return True
    if word[0].isdigit():
        return True
    return word in OPERATORS | {
        "ket", "CFF", "dx", "dy", "dt", "dr", "ds", "dE", "dF", "dJ", "dM",
        "dS", "dT", "dV", "dg", "dk", "ln", "tr", "ka", "qp", "vt", "xy",
        "kA", "PV", "cΔt", "cm", "SI", "B",
    } or (len(word) == 1 and word.isascii() and word.isalpha())


PREAMBLE = r"""
\documentclass[11pt,letterpaper]{article}
\usepackage[margin=0.85in]{geometry}
\usepackage[T1]{fontenc}
\usepackage{lmodern,amsmath,amssymb,xcolor}
\definecolor{foundationRed}{HTML}{A70000}
\definecolor{foundationInk}{HTML}{272727}
\definecolor{foundationMuted}{HTML}{56504D}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0.64em}
\setlength{\emergencystretch}{3em}
\pagestyle{empty}
\begin{document}
"""


def worksheet(track, course, index, week=None, assessment=None):
    is_diagnostic = week is None
    title = course["title"]
    reference = ("Undergraduate Physics / Course 9153" if track == "particle" else
                 f"{track.title()} Track / {'Term' if track == 'graduate' else 'Course'} {index}")
    name = "Course diagnostic" if is_diagnostic else f"Week {week} problem set"
    heading = "" if is_diagnostic else course["weeks"][week - 1]["title"]
    subject = "Mathematics" if track == "mathematics" else "Physics"
    if track == "mathematics":
        reference = f"Undergraduate Mathematics / Course {index}"
    if assessment:
        name = {"midterm": "Midterm examination", "final": "Final examination"}[assessment]
        instructions = ("Show all reasoning. You may use the course references and a calculator. "
                        "Allow 90 minutes for the midterm or 120 minutes for the final. "
                        "All questions are equally weighted.")
        prompts = [(f"Question {n}", prompt) for n, prompt in enumerate(course[assessment], 1)]
    elif is_diagnostic:
        instructions = ("Show your reasoning. Number your solutions, then use the diagnostic form "
                        "on the course page to prepare them for review.")
        if track == "mathematics":
            instructions = "Try these questions before Week 1. Show your reasoning and note any topics you want to review."
            if course.get("project"):
                instructions += " Use the diagnostic form on the course page to prepare your work for review."
        labels = [f"Question {n}" for n in range(1, len(course["diagnostic"]) + 1)]
        prompts = zip(labels, course["diagnostic"])
    else:
        problem_set = course["problemSets"][week - 1]
        instructions = ("Estimated working time: " + problem_set["minutes"].replace("–", "-") +
                        ". Show your reasoning. Use Python or R for computational work where requested.")
        if track == "mathematics":
            instructions += " " + course["weeks"][week - 1]["study"]
        prompts = [(f"{number}. {label}", prompt)
                   for number, (label, prompt) in enumerate(problem_set["problems"], 1)]
    sections = "\n".join(
        r"{\sffamily\bfseries\color{foundationRed} " + label + r"}\par " + typeset(prompt) + r"\par\medskip"
        for label, prompt in prompts
    )
    return rf"""
{{\sffamily\bfseries\color{{foundationRed}} FLORIDA FUTURE FOUNDATION}}\hfill
{{\small\sffamily\color{{foundationMuted}} {subject}}}\par
{{\color{{foundationRed}}\rule{{\textwidth}}{{0.8pt}}}}\par
\vspace{{0.13in}}
{{\small\sffamily\color{{foundationMuted}} {reference}}}\par
{{\LARGE\sffamily\bfseries\color{{foundationInk}} {title.translate(TEXT)}\par}}
{{\large\sffamily\bfseries {name}{' / ' + heading.translate(TEXT) if heading else ''}\par}}
\vspace{{0.07in}}
{{\color{{foundationMuted}} {instructions}}}\par
\vspace{{0.15in}}
{sections}
\vfill
{{\color{{foundationRed}}\rule{{\textwidth}}{{0.4pt}}}}\par
{{\small\sffamily\color{{foundationMuted}} {reference}\hfill {name}}}
\clearpage
"""


def compile_course(job):
    track, index, course, temp = job
    stem = f"{track}-{index:02}"
    source = Path(temp) / f"{stem}.tex"
    sheets = [worksheet(track, course, index)] + [
        worksheet(track, course, index, week) for week in range(1, len(course["weeks"]) + 1)
    ]
    if track == "mathematics":
        sheets.extend(worksheet(track, course, index, assessment=exam) for exam in ("midterm", "final"))
    source.write_text(PREAMBLE + "".join(sheets) + r"\end{document}")
    process = subprocess.run(
        ["pdflatex", "-halt-on-error", "-interaction=nonstopmode", source.name],
        cwd=temp, capture_output=True, text=True,
    )
    if process.returncode:
        raise RuntimeError(f"{stem}\n{process.stdout[-3500:]}\n{process.stderr[-1500:]}")
    with fitz.open(source.with_suffix(".pdf")) as packet:
        if len(packet) != len(sheets):
            raise ValueError(f"{stem} produced {len(packet)} pages for {len(sheets)} worksheets")
        dest = ROOT / "dist" / "worksheets" / track / f"{index:02}"
        dest.mkdir(parents=True, exist_ok=True)
        for page in range(len(sheets)):
            basename = "diagnostic.pdf" if page == 0 else f"week-{page:02}.pdf"
            if page > len(course["weeks"]):
                basename = ("midterm.pdf", "final.pdf")[page - len(course["weeks"]) - 1]
            with fitz.open() as pdf:
                pdf.insert_pdf(packet, from_page=page, to_page=page)
                label = "Diagnostic" if page == 0 else f"Week {page} problem set"
                if page > len(course["weeks"]):
                    label = basename.removesuffix(".pdf").capitalize() + " examination"
                pdf.set_metadata({"title": f"{course['title']} - {label}", "author": "Florida Future Foundation"})
                pdf.save(dest / basename, deflate=True)
    return len(sheets)


def main():
    data = json.loads(subprocess.check_output(["node", ROOT / "scripts" / "read-course-materials.cjs"]))
    particle = subprocess.check_output([
        "node", "--input-type=module", "-e",
        "import {particlePhysics} from './scripts/particle-physics.mjs'; console.log(JSON.stringify(particlePhysics));",
    ], cwd=ROOT)
    data["particle"] = [json.loads(particle)]
    mathematics = subprocess.check_output([
        "node", "--input-type=module", "-e",
        "import {mathematicsCourses} from './scripts/mathematics-courses.mjs'; console.log(JSON.stringify(Object.values(mathematicsCourses)));",
    ], cwd=ROOT)
    data["mathematics"] = json.loads(mathematics)
    sets = json.loads(subprocess.check_output([
        "node", ROOT / "scripts" / "build-weekly-problem-sets.mjs", "--json",
    ]))
    for track, courses in data.items():
        for index, course in enumerate(courses, 1):
            key = f"{track}-{course.get('number', index)}"
            course["problemSets"] = sets[key]
    if sys.argv[1:] == ["--previews-only"]:
        build_web_previews(data)
        return
    with TemporaryDirectory(prefix="phynxt-worksheets-") as temp:
        jobs = [
            (track, course.get("number", index), course, temp)
            for track, courses in data.items()
            if sys.argv[1:] != ["--mathematics-only"] or track == "mathematics"
            for index, course in enumerate(courses, 1)
        ]
        with ThreadPoolExecutor(max_workers=4) as pool:
            count = sum(pool.map(compile_course, jobs))
    if "--pdf-only" not in sys.argv[1:]:
        build_web_previews(data)
    print(f"Built {count} one-page worksheets.")


if __name__ == "__main__":
    main()
