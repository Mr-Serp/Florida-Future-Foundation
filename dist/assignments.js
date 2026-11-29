// Each line pairs a derivation with a computational check for the same week.
const weeklyAssignments = [
`Spectral projectors | Derive the projectors and spin-flip probability for H = ℏ(ωz σz + ωx σx)/2. | Set ℏ = 1 and sweep ωx at fixed ωz = 1. Compare matrix exponentiation with your probability formula.
Time evolution | Derive the autocorrelation for an equal superposition of three states with energies 0, ℏω and 3ℏω. | Plot its squared magnitude over two periods and locate all full revivals.
Angular momentum | Couple two spin-½ systems and find the singlet and triplet eigenstates of total J². | Build J² with Kronecker products and verify the predicted multiplicities.
Spin rotations | Use the Pauli algebra to derive exp(−iθσy/2) and its action on the +z state. | Rotate the Bloch vector numerically and compare all three spin expectation values with your expressions.
Nondegenerate perturbation | Calculate the first two energy corrections for a two-level Hamiltonian with gap Δ and off-diagonal perturbation λg. | Diagonalize it for λg/Δ from 0.001 to 0.2 and estimate the leading power of the energy error.
Degenerate perturbation | For H₀ = diag(0,0,Δ) with couplings λg between levels 1 and 2 and λh between levels 2 and 3, find the first-order split and the leading split for g = 0. | Fit the exact small-λ splitting for each case and report the slopes on log-log axes.
Variational principle | Minimize the expectation of the harmonic oscillator Hamiltonian over normalized Gaussians of variable width. | Perform the minimization numerically, then repeat with a positive quartic potential and report how the optimal width changes.
Driven transitions | Derive first-order transition probability for a two-level system under a sinusoidal drive applied for a finite time. | Integrate the two-level Schrödinger equation and compare the near-resonant peak at two drive strengths.
Sudden quench | Derive the energy probabilities when a spin prepared along +z is suddenly evolved under a Hamiltonian along x. | Numerically evolve the state and check norm, energy conservation and the time dependence of ⟨σz⟩.
Born scattering | Fourier-transform a three-dimensional Gaussian potential and derive the angular dependence of the first Born cross section. | Integrate over angle numerically and check the low-momentum limit against your formula.
Density matrices | Derive the reduced state and purity of cos θ ket(00) + sin θ ket(11). | Implement a partial trace and plot purity and von Neumann entropy versus θ.
Identical particles | Construct the allowed spatial-spin states for two spin-½ fermions occupying two orthogonal orbitals. | Build the swap matrix, restrict it to the antisymmetric subspace and check its dimension and eigenvalues.
Adiabatic passage | For H(t) = (vt σz + Δσx)/2, find the instantaneous gap and where the eigenvectors change fastest. | Integrate a finite sweep for three rates and compare final instantaneous ground-state probabilities.
Quantum model validation | Derive norm and energy conservation for a time-independent Hermitian Hamiltonian. | Compare forward Euler with exact unitary propagation of a two-level system and quantify both conservation errors.`,
`Variational mechanics | Derive the nonlinear pendulum equation and small-angle period. | Integrate at three amplitudes and compare measured periods with the small-angle value.
Central forces | Derive the effective radial potential and circular-orbit condition for V = −k/r. | Integrate circular and eccentric trajectories and report energy and angular momentum drift.
Hamiltonian flow | Derive Hamilton’s equations for the oscillator and show its phase-space flow has zero divergence. | Compare explicit Euler and symplectic Euler over 100 periods and plot energy error.
Canonical transformations | Show that Q = ln q and P = qp are canonical for q > 0 and rewrite the free Hamiltonian. | Evolve the same initial condition in both coordinate systems and compare trajectories before q reaches zero.
Relativistic action | Starting from the free-particle proper-time action, derive momentum and energy as functions of velocity. | Plot relativistic and Newtonian momentum and find the speed where their ratio reaches 1.1.
Scalar field | Vary the real Klein–Gordon action and derive its dispersion relation. | Evolve one sinusoidal mode on a periodic grid and measure the phase error as grid spacing decreases.
Noether current | Derive the conserved global U(1) current of a free complex scalar and evaluate it for a plane wave. | Evolve a complex Fourier superposition and check total charge conservation.
Wave energy | Derive the energy density and flux for a one-dimensional massless scalar. | Evolve a localized right-moving pulse and verify energy balance over a fixed subinterval.
Driven oscillators | Derive the steady-state amplitude and phase for a damped driven oscillator. | Simulate several drive frequencies and locate the amplitude maximum, separating transients from steady state.
Gauge freedom | Derive the change in the electromagnetic potential under Aμ → Aμ + ∂μχ and prove Fμν is invariant. | Apply a smooth gauge function on a grid and measure the error in the reconstructed fields.
Gauss constraint | Derive Gauss’s law from variation of the scalar potential and explain why it constrains initial data. | Decompose a periodic numerical vector field into longitudinal and transverse Fourier components and compare divergences.
Maxwell waves | Derive the vacuum wave equation and the relationship among E, B and the propagation direction. | Reconstruct a narrow-band pulse using Fourier modes and check that the integrated field energy is constant.
Stress tensor | Derive electromagnetic energy density and Poynting flux from the stress tensor. | Superpose counterpropagating equal-amplitude waves and plot energy density and flux over one period.
Continuity equation | Derive local and integral charge conservation from Maxwell’s equations. | Choose a translating one-dimensional charge profile and compare numerical charge change in a window with current through its endpoints.`,
`Lorentz geometry | Derive the metric-preserving condition for a boost and show that it preserves timelike, null, and spacelike separations. | Transform a set of time and position intervals and check their invariants.
Stress-energy and equivalence | Use the equivalence principle to relate a uniform acceleration to the leading redshift between two stationary observers. Explain the physical meaning of the components of the stress-energy tensor for dust. | Compare the leading redshift with the exact Rindler relation at three separations.
Tensor transformations | Derive the flat-plane metric and nonzero Christoffel symbols in polar coordinates. | Integrate a straight-line geodesic in polar coordinates and compare with its Cartesian representation.
Connections and geodesics | Derive the geodesic equation from the metric action and relate it to parallel transport along the curve. | Integrate two paths in polar coordinates and confirm that transforming the geodesics to Cartesian coordinates gives straight lines.
Curvature | Compute the Ricci scalar for a sphere of radius R. | Estimate curvature from the area of small spherical caps at several radii and compare with the analytic Gaussian curvature.
Killing symmetries | Prove that contraction of a Killing vector with an affine geodesic tangent is conserved. | Check angular momentum conservation in a numerical geodesic on a sphere.
Einstein equations and the Newtonian limit | Derive the Poisson equation from the weak, static, slow-motion limit of Einstein’s equations. State the role of the stress-energy trace. | Compare the Newtonian radial acceleration with the weak-field acceleration inferred from the metric far from a compact source.
Schwarzschild solution | Use the vacuum Einstein equations with a static spherical metric ansatz to determine the Schwarzschild exterior. | Evaluate the Ricci tensor numerically outside the horizon and test convergence toward zero.
Schwarzschild orbits | Derive E and L for a circular timelike Schwarzschild orbit and the stability condition r > 6M. | Plot the effective potential across the stable and unstable branches and integrate one perturbed orbit on each.
Horizon coordinates | Derive the ingoing Eddington–Finkelstein line element and its radial null slopes. | Plot ingoing and outgoing rays through the horizon in these coordinates.
Rotating black holes | Use the Kerr horizon equation to find both horizon radii and distinguish the outer horizon from the static limit. | Plot the outer horizon and static limit for several subextremal spins.
Black-hole thermodynamics | Relate surface gravity, temperature, and horizon area for Schwarzschild. Verify the differential first law using these quantities. | Plot temperature and entropy versus mass and check the differential relation numerically.
FLRW cosmology | Derive the scale-factor evolution for a flat matter-dominated universe from the Friedmann equation. | Integrate the equation over a finite time interval and compare with the power-law solution.
Einstein–Maxwell baseline | Use spherical symmetry and Gauss’s law to obtain the radial electric field and integrate the mass equation for Reissner–Nordström. | Evaluate f(r) from numerical integration outside the outer horizon and compare with the analytic result.`,
`Klein–Gordon modes | Derive the dispersion relation and orthogonality of plane-wave modes in a periodic box. | Generate the box spectrum and verify the frequency of a real standing wave.
Canonical quantization | Derive equal-time field commutators from mode commutators in a finite periodic box. | Reconstruct the regulated periodic delta function with increasing mode cutoff and measure its width.
Free propagator | Derive the Euclidean frequency-space propagator of an oscillator and invert it to time space. | Invert it numerically and compare near and far from zero time.
Dirac projectors | Verify that the free Dirac Hamiltonian squares to p² + m² in natural units. | Diagonalize at several momenta and check positive- and negative-energy multiplicities.
Wick contractions | Enumerate free scalar contractions for four insertions and derive the Gaussian fourth-moment identity. | Sample a correlated Gaussian vector and compare the fourth moment with the contraction prediction.
Time ordering | Derive the second-order Dyson term for a constant two-level interaction. | Compare the truncated propagator with the exact exponential and estimate the error order.
Euclidean path integral | Discretize the periodic Euclidean oscillator action and show how the inverse quadratic kernel gives its covariance. | Invert the kernel at two lattice spacings and check agreement with the continuum periodic correlator.
Scalar scattering | Derive the tree-level 2→2 amplitude in real λφ⁴ theory. | Compute the center-of-mass phase-space integral numerically with the identical-particle factor and compare with the analytic total cross section.
Two-body decay | Derive the daughter momentum and decay width for a constant amplitude into two distinct scalar daughters. | Sweep one daughter mass and verify threshold closure.
Spinor currents | Use the Dirac equations to show qμ Jμ = 0 for an on-shell elastic fermion current. | Construct positive-energy spinors for two noncollinear momenta and check current conservation numerically.
Gauge dependence | Show the longitudinal part of a covariant photon propagator drops out between conserved currents. | Build explicit four-vectors with q·J = 0 and evaluate the current contraction for several gauge parameters.
Polarization sum | Derive the spatial projector onto the two transverse polarizations for a photon direction n. | Sample directions and check the projector symmetry, rank and null vector.
Mandelstam variables | Derive s + t + u for elastic scattering and t as a function of center-of-mass angle. | Generate four-momenta for equal masses and verify the identity and allowed t range.
Tree-level Compton scattering | Write the two tree-level Dirac amplitude terms and show their sum vanishes under replacement of one photon polarization by its momentum. | Evaluate that cancellation at a nonforward kinematic point and compare the residual with the two separate terms.`,
`Canonical ensemble | Derive the mean and variance of energy for N distinguishable two-level systems. | Sample canonical energies and compare the sample mean and variance at three temperatures.
Microcanonical counting | Derive the multiplicity at fixed excitation count for N two-level systems. | Use log binomial coefficients to compare entropy with the Stirling approximation across excitation fractions.
Ideal gas velocities | Derive the Maxwell speed distribution and its mean-square speed. | Sample Gaussian velocity components and compare the speed histogram and second moment with your prediction.
Quantum occupation | Derive the single-level mean occupation for bosons and fermions in the grand canonical ensemble. | Plot both and their classical approximation over a range of β(ε − μ) greater than zero.
One-dimensional Ising chain | Diagonalize the zero-field transfer matrix and derive the finite periodic partition function. | Verify it by enumerating configurations for N = 4 through 12.
Correlation length | Derive the infinite-chain zero-field Ising correlation length from transfer matrix eigenvalues. | Compare exact finite-chain correlations at several temperatures and identify finite-size effects.
Monte Carlo equilibrium | Derive why single-spin Metropolis updates satisfy detailed balance for the Ising model. | Simulate a small periodic chain and benchmark energy against exact enumeration with estimated sampling error.
Mean-field transition | Expand the mean-field Ising self-consistency equation near its critical temperature. | Solve for the nonzero magnetization and fit the exponent close to criticality.
Landau free energy | Find the minima of F = am²/2 + bm⁴/4 for b > 0 and derive zero-field susceptibility on either side of a = 0. | Minimize with a small external field and compare the finite-difference susceptibility to theory.
Gaussian fields | Derive the momentum-space covariance for a massive Gaussian field. | Invert the periodic one-dimensional lattice kernel and compare the correlation length with 1/m at small lattice spacing.
Real-space decimation | Sum over alternating spins in the infinite zero-field 1D Ising chain to derive K′ = ½ ln cosh(2K). | Iterate the map and compare ξ after each step in the new lattice units.
Power counting | Derive engineering dimensions of φ², φ⁴ and φ⁶ couplings in d dimensions. | Plot their linearized RG trajectories for d = 3 and d = 4, and identify zero linear slopes.
Finite-size effects | Derive the relation between canonical heat capacity and energy variance. | Locate the heat-capacity peak for several small square Ising lattices using enumeration or Monte Carlo and report uncertainty or resolution.
Scaling collapse | Show how C(r) = r⁻ᵖ f(r/ξ) predicts a collapse of rᵖ C(r) versus r/ξ. | Use 1D Ising correlation curves at several temperatures to test the collapse with the exact p and ξ.`,
`Loop power counting | Determine superficial UV divergence of ∫dᵈk/(k² + m²)². | Evaluate its radial integral with a cutoff in d = 3, 4 and 5 and test the predicted asymptotic behavior.
Subtraction | Derive a convergent integrand by subtracting the same four-dimensional loop integral at a reference mass M. | Integrate the difference at increasing cutoffs and compare with the infinite-cutoff logarithm.
Feynman parameters | Combine two Euclidean scalar denominators with one Feynman parameter and complete the square. | Compare direct and parameterized numerical integrals for a one-dimensional finite example at nonzero momentum.
Running coupling | Solve μ dg/dμ = b g³ at an initial scale. | Integrate in ln μ for positive and negative b and compare over a perturbative range.
SU(2) algebra | Derive the SU(2) structure constants using Tᵃ = σᵃ/2. | Compute commutators and verify the Jacobi identity numerically.
Non-Abelian field strength | Derive Fμν from the commutator of covariant derivatives with Dμ = ∂μ − igAμ. | Use constant noncommuting SU(2) potentials and plot tr(F₁₂²) as one potential tilts relative to the other.
Covariant gauge | Invert the free Abelian quadratic kernel using transverse and longitudinal projectors in Euclidean momentum space. | Check the inversion for several nonzero momenta and gauge parameters.
Gauge invariants | Derive how a lattice plaquette transforms under local gauge transformations at its four vertices. | Construct an SU(2) plaquette and verify invariance of its trace under four independent transformations.
Heavy-field matching | Solve the classical heavy scalar equation for a source proportional to φ² and expand through two derivatives. | Compare the exact momentum-space exchange with the leading and next-order EFT at several momenta below threshold.
Field redefinitions | Show how an infinitesimal φ redefinition generates an operator proportional to the leading equation of motion up to a boundary term. | On a periodic field configuration, check an integration-by-parts identity with grid refinement.
EFT uncertainties | Derive the remainder of truncating 1/(1 − s/M²) after its quadratic term. | Plot the error by truncation order and compare with the first omitted term over |s|/M² ≤ 0.5.
Matching an observable | Expand a heavy-mediator exchange amplitude at fixed scattering angles in the low-energy limit. | Fit its first two coefficients from synthetic amplitudes and quantify the bias as the highest fit momentum changes.
Gravitational power counting | Determine the mass dimensions of the Einstein–Hilbert prefactor, R² and CFF coefficients in four dimensions with canonical Maxwell normalization. | Estimate the dimensionless CFF expansion parameter for Schwarzschild tetrad curvature at several radii and cutoff masses.
Local and nonlocal terms | Explain why a polynomial in q² can be represented by local derivative operators and q² ln(q²/μ²) cannot near q² = 0. | Fit low-degree polynomials to the logarithmic term over nested momentum intervals and examine the inferred linear coefficient.`,
`Scalar fields on FLRW | Derive the cosmic-time equation for free minimally coupled scalar modes on spatially flat FLRW. | Solve for constant a and verify mode frequencies and Wronskian conservation.
Conformal time | Rescale the scalar field by a in four dimensions and derive the conformal-time frequency for minimal coupling. | Compare the rescaled and original mode solutions for a smooth scale-factor history.
Adiabatic modes | Derive the leading WKB oscillator mode and the condition on ω′/ω². | Integrate a smooth frequency ramp and compare WKB error at three ramp durations.
Sudden frequency quench | Match a normalized oscillator mode and its derivative across a sudden change in frequency to derive α and β. | Solve a smooth quench numerically and check convergence to the abrupt limit.
Bogoliubov identities | Derive the inverse of b = αa + βa† and the expected b-number in the a-vacuum. | Truncate the Fock basis and check the number expectation for several β values and basis sizes.
Rindler geometry | Transform the Minkowski metric to Rindler coordinates and derive the proper acceleration of a fixed-position observer. | Plot two worldlines in inertial coordinates and estimate their invariant accelerations numerically.
Unruh detailed balance | For an ideal thermal detector response at T = a/(2π), derive the excitation-to-deexcitation ratio as a function of gap. | Generate rates at several gaps and recover T from the log ratio.
Horizon peeling | Derive the exponential relation between a regular outgoing null coordinate and Schwarzschild retarded time near a simple horizon. | Compute the mapping over several e-folds and recover κ by fitting its log slope.
Hawking spectrum | From |β|/|α| = exp(−πω/κ) and |α|² − |β|² = 1, derive the Planck occupation. | Plot occupations at two κ values and integrate the corresponding idealized 1D energy flux, omitting greybody factors.
Black-hole first law | For Schwarzschild, derive T from κ and verify dM = T dS using S = A/4 in Planck units. | Evaluate numerical derivatives over a mass grid and quantify the finite-difference error.
Evaporation model | With dM/dt = −k/M², derive the time to reach a specified cutoff mass. | Integrate to that cutoff and compare the computed time with the analytic result for three initial masses.
Vacuum subtraction | Derive the subtracted energy for two oscillator vacua with distinct frequencies. | Sum mode energies for massive and massless scalars in a 1D periodic box with a shared cutoff, excluding the zero mode, and test for residual cutoff dependence.
Mode mixing in a pulse | For an oscillator with a finite interval of changed frequency, compose the two matching transformations. | Compare |β|² versus pulse duration with a piecewise numerical evolution and identify destructive interference.
Semiclassical validity | For the evaporation model, derive how the ratio of light-crossing time to evaporation timescale depends on mass. | Plot that ratio and the horizon curvature scale over your simulated mass range and state where your approximation loses control.`,
`Conventions and baseline | Derive the Reissner–Nordström horizon and extremality formulas in geometrized units and identify which asymptotic coefficients encode M and Q. | Validate a horizon solver on neutral and charged solutions before approaching extremality.
Curvature and fields | Determine radial scaling of the Schwarzschild Weyl tensor in an orthonormal frame and of a test Coulomb F. | Evaluate their characteristic magnitudes and plot the radial suppression of the curvature–electromagnetic correction relative to Maxwell.
Operator dimensions | Determine the dimensions of CFF, (Fμν F^μν)², and their Wilson coefficients in four dimensions. | Choose a cutoff and plot independent dimensionless suppression estimates as functions of radius on an exterior Coulomb background.
Basis translation | Use the four-dimensional Weyl decomposition to express CFF through Riemann, Ricci and scalar-curvature contractions with F. | Evaluate both sides at one exterior point using tensors of a charged spherical background and compare the contraction numerically.
Leading equations | Take the trace of the leading Einstein–Maxwell equations in four dimensions and replace Ricci via the Maxwell stress tensor. | Compare the resulting tensor expression with Ricci computed from the baseline metric at several exterior radii.
Double-root perturbation | Linearize f = 0 and ∂ᵣf = 0 for f = f₀ + εA/r⁴ at fixed nonzero Q around extremality. | Solve the full algebraic conditions for small signed ε and test first-order accuracy in mass and radius.
Physical parameter fixing | Show how an additive εB/r term in f changes the mass inferred from the 1/r coefficient. | Compare extremality shifts at fixed input mass parameter and after translating to asymptotic mass.
Near-extremal conditioning | Derive the square-root growth of the separation between unperturbed horizons as M − |Q| approaches zero from above. | Compare subtraction-based and algebraically stabilized evaluations of the horizon gap as numerical precision becomes limiting.
Benchmark translation | Identify the metric, charge convention and coefficient normalization used in the linked charged-black-hole paper. | Translate one benchmark case into your conventions and reproduce a numerical value or normalized curve.
Residual checks | Derive which residuals should be of second order when first-order mass and radius shifts satisfy the double-root equations. | Measure residual slopes for the toy correction A/r⁴ and identify the precision floor.
Entropy as a second observable | For the uncorrected solution, derive the derivative of S = πr₊² with respect to mass at fixed Q outside extremality. | Compare finite differences with the analytic derivative and quantify the loss of conditioning as extremality approaches.
Identifiability | For two observables linear in three coefficients, derive the rank bound and describe the invisible coefficient combinations. | Analyze the singular values of a two-observable toy sensitivity matrix and vary one row until it becomes nearly dependent.
Error budget | For a benchmark expression linear in coefficients, derive how coefficient covariance propagates to an observable variance. | Check the propagation with sampling and separately report numerical tolerance and EFT truncation estimates.
Independent replication | State the approximations and physical inputs needed to reproduce your chosen first-order result. | Rerun the calculation over a new parameter grid and compare two independent implementations or one implementation against a closed-form benchmark.`
].map(course => course.split('\n').map(line => {
  const [title, hand, code] = line.split(' | ');
  return {title, hand, code};
}));

const courseAssessments = [
  {
    midterm: [
      'Find the eigenpairs and propagator of H = ℏ(2σz + σx)/2, and predict the first time the spin-flip probability reaches a maximum for a +z initial state.',
      'For H₀ = diag(0,0,2) and V coupling states 1 and 3 with unit strength, compute the first nonzero shift of both low-energy states. Verify the error scaling against exact eigenvalues.'
    ],
    final: [
      'Derive the first Born differential cross section for V(r) = V₀ exp(−r/a) up to the standard normalization factor. Use angular quadrature to determine how the forward hemisphere’s share changes with ka.',
      'Trace out one spin of √p |00⟩ + √(1−p) |11⟩ and derive the purity and entropy. Compute both across p, and explain how the results differ from those of the full two-spin state.'
    ],
    project: ['When does slow driving preserve a quantum state?', 'Derive the instantaneous gap of a finite two-level avoided crossing. Sweep the gap and drive rate, measure final excitation, and check timestep and endpoint sensitivity. Compare with the expected suppression for slow sweeps and identify which parameter combinations best organize your results.']
  },
  {
    midterm: [
      'For V(r) = kr²/2 with k > 0, derive circular-orbit conditions and the radial oscillation frequency at fixed angular momentum.',
      'Integrate a slightly perturbed orbit with two integration methods. Compare periapsis spacing to your prediction and quantify energy drift.'
    ],
    final: [
      'Derive the field equation and Noether energy for a real scalar with potential U(φ) = m²φ²/2 + λφ⁴/4. State how periodic boundaries enter the conservation proof.',
      'Construct a numerical scalar pulse and test its energy balance at two resolutions. Separately, show how Gauss’s law and charge continuity make the Maxwell divergence constraint propagate.'
    ],
    project: ['Energy transport in classical fields', 'Model a localized packet in a periodic one-dimensional Klein–Gordon field. Predict the group velocity of a narrow-band packet, measure its travel and spreading at several masses, and distinguish physical dispersion from grid error with a resolution study.']
  },
  {
    midterm: [
      'Compute the angular Christoffel symbols of a round sphere and derive an equatorial geodesic as an exact solution.',
      'Derive the weak-field Newtonian limit of Einstein’s equations. State each approximation and explain how the stress-energy source reduces to mass density.'
    ],
    final: [
      'Derive the Schwarzschild photon-sphere radius and explain how the horizon and photon sphere differ. For Kerr, state how the horizon radius changes with spin.',
      'Derive the scale-factor evolution and redshift relation for a flat matter-dominated FLRW model. Check the result by numerical integration and state the domain of the model.'
    ],
    project: ['Light capture by charged black holes', 'Derive the critical impact parameter of a Reissner–Nordström black hole as a function of charge. Recover it independently by bracketing capture and escape in a ray integrator. Report convergence and check the Schwarzschild and extremal limits.']
  },
  {
    midterm: [
      'Derive the finite-box real scalar mode expansion and show how it gives the equal-time regulated delta function.',
      'From the periodic Euclidean oscillator action, derive the lattice quadratic kernel. Obtain its covariance numerically and test convergence of the two-point function at a fixed nonzero Euclidean time.'
    ],
    final: [
      'Derive the tree-level amplitude and total cross section for real λφ⁴ scattering in the center-of-mass frame, including identical final states. Check by numerical angular integration.',
      'Write the two Compton diagrams as spinor amplitudes, prove the Ward identity for one external photon, and demonstrate cancellation numerically at two scattering angles.'
    ],
    project: ['Gauge checks in tree-level scattering', 'Build a reproducible Compton-scattering calculation using explicit spinors and transverse photon polarizations. Compare the spin-averaged result with a published or textbook benchmark, test a Ward identity at multiple angles, and report numerical tolerances.']
  },
  {
    midterm: [
      'Derive the zero-field Ising-chain transfer-matrix eigenvalues and finite periodic partition function. Obtain mean energy from its temperature derivative.',
      'Compute the energy by enumeration and by Metropolis sampling for an eight-spin chain at two temperatures. Estimate sampling error and explain how autocorrelation affects it.'
    ],
    final: [
      'Derive the zero-field 1D Ising decimation rule and show how its correlation length transforms. Confirm the result by iterating from two starting temperatures.',
      'Derive the canonical heat-capacity fluctuation formula, then estimate peak temperatures for two small periodic square lattices. Discuss resolution and what the results can establish about the thermodynamic limit.'
    ],
    project: ['Finite-size signatures in the Ising model', 'Use exact enumeration for a small square lattice to validate a Metropolis implementation. Measure heat capacity and absolute magnetization over a temperature grid for several sizes. Report equilibration, autocorrelation-aware errors, and how the peak location varies with size.']
  },
  {
    midterm: [
      'Compute the cutoff dependence of the four-dimensional Euclidean integral ∫d⁴k/(k² + m²)² after subtraction at mass M. Verify the limiting answer numerically at three cutoffs.',
      'Derive the SU(2) commutators and the covariant transformation of field strength. Test the latter on constant matrix potentials under a global rotation.'
    ],
    final: [
      'Integrate out a heavy real scalar coupled to φ² at tree level through the first derivative correction. Show how the matched amplitude reproduces the low-energy expansion of exchange.',
      'At three values of the momentum-to-mass ratio, compare exact and truncated amplitudes at fixed angle. Identify where the first omitted term estimates the observed error and explain any cancellations.'
    ],
    project: ['How far can a matched EFT be trusted?', 'Use a heavy scalar mediator as a solvable ultraviolet model. Match at two truncation orders, map the approximation error across energy and angle below the pole, and identify where an omitted-term estimate succeeds or fails.']
  },
  {
    midterm: [
      'Derive the conformal-time equation for a massive minimally coupled scalar on spatially flat FLRW after rescaling by a.',
      'Match a normalized oscillator mode across a sudden frequency jump from ω₁ to 2ω₁. Determine the particle number, then simulate smooth jumps to test the abrupt limit and track the Wronskian.'
    ],
    final: [
      'Derive the Schwarzschild horizon temperature using the near-horizon surface gravity and the thermal Bogoliubov ratio. Verify the first law from the area entropy.',
      'Integrate the toy law dM/dt = −k/M² down to a declared cutoff. Quantify the separation of crossing and evaporation timescales and state which assumptions prevent extrapolation to the endpoint.'
    ],
    project: ['Particle production in a changing background', 'Choose a smooth positive frequency profile with distinct constant early and late limits. Integrate normalized modes, extract β in the late-time basis, and benchmark against the sudden and adiabatic limits. Report Wronskian error and explain the physical interpretation of the chosen vacuum.']
  },
  {
    midterm: [
      'Write the four-dimensional Weyl decomposition contracted with two Maxwell tensors. Use leading Einstein–Maxwell equations to explain why Ricci terms can feed into electromagnetic self-interactions under field redefinitions.',
      'For the toy metric correction εA/r⁴, derive first-order shifts in the extremal mass and radius at fixed charge. Verify both using a numerical double-root solve and estimate remainder scaling.'
    ],
    final: [
      'Reproduce the leading extremality shift for one published choice of higher-derivative coefficients. State conventions, charge definition, normalization and truncation order.',
      'Independently verify one part of the calculation by a different basis, numerical solve, or closed-form limiting case. Report the error and explain which statements require matching to a specific underlying quantum theory.'
    ],
    project: ['Higher-derivative extremality in Einstein–Maxwell theory', 'Replicate one published benchmark at fixed physical charge, zero rotation and first order in the EFT coefficients. Translate conventions explicitly, verify a zero-coupling limit, and examine one sensitivity or a second observable if time permits. Submit a thesis-style report and give a 20-minute oral defense.']
  }
];
