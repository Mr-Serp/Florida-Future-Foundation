// One course per block. Each weekly line contains a topic, a derivation and a model.
const undergraduateUnits = [
`Calculus I
Limits | Evaluate (x²−1)/(x−1) as x→1 | Tabulate both one-sided limits.
Continuity | Prove a root of x³+x−1 lies in (0,1) | Implement bisection and log bracket width.
Derivatives | Derive d(x³)/dx from the definition | Compare forward and central differences across step sizes.
Product and chain rules | Differentiate x² exp(−x²) | Check the result with finite differences.
Implicit differentiation | Find tangents to x²+xy+y²=3 at (1,1) | Plot the curve and tangent.
Related rates | Relate radius and volume rates for a sphere | Simulate constant volume inflow and compare dr/dt.
Optimization | Find the maximum area of a rectangle with fixed perimeter | Verify by sampling and numerical optimization.
Taylor approximation | Derive the cubic expansion of sin x about zero | Plot error and fit its small-x power.
Antiderivatives | Recover position from a(t)=3t with specified initial data | Integrate numerically and compare endpoints.
Riemann sums | Derive the right-endpoint sum for x² on [0,1] | Estimate convergence as the mesh shrinks.
Fundamental theorem | Differentiate the integral of exp(−t²) from 0 to x² | Compare quadrature differences to the analytic derivative.
Substitution | Integrate 2x exp(−x²) from 0 to 2 | Compare quadrature before and after substitution.
Area and volume | Derive the volume under rotation of y=x² on [0,1] around the x-axis | Sum disks numerically and quantify errors.
Work | Derive the work to stretch a spring from x=0 to x=L | Integrate a sampled force curve and compare to theory.`,
`Classical Physics I · Mechanics
Units and vectors | Derive the dimensions of acceleration and momentum | Transform a trajectory between SI and centimeter units and check consistency.
Kinematics | Derive trajectory and range on level ground | Integrate motion and compare ranges over launch angles.
Newton’s laws | Find the acceleration of two masses linked over an ideal pulley | Propagate positions for three mass ratios.
Friction | Derive the critical angle for static friction on an incline | Simulate the transition to sliding across angles.
Work and energy | Derive mechanical energy conservation for a spring | Integrate the motion and quantify energy drift.
Momentum | Solve a one-dimensional elastic collision | Sweep mass ratios and check kinetic energy and momentum.
Circular motion | Derive the radial force for uniform circular motion | Compare finite-difference acceleration from a sampled orbit with theory.
Rotation | Derive the moment of inertia of a uniform disk | Approximate with annular cells and refine the mesh.
Torque and rolling | Derive the acceleration of a disk rolling without slipping | Compare its descent time with a hoop and a point mass.
Angular momentum | Derive areal velocity for a central force | Measure swept areas in a numerical elliptical orbit.
Gravitation | Derive circular orbital speed and escape speed | Integrate nearby trajectories and classify bound and unbound cases.
Equilibrium | Solve force and torque balance for a simply supported beam with a point load | Sweep load position and plot support reactions.
Oscillation | Derive the ideal pendulum’s small-angle period | Integrate at three amplitudes and compare actual periods.
Drag | Derive terminal speed with linear drag | Fit a simulated fall trajectory and recover the drag constant.`,
`Calculus II
Integration by parts | Integrate x exp(−x) from 0 to 3 | Benchmark trapezoid integration.
Partial fractions | Integrate 1/[(x+1)(x+2)] on [0,1] | Compare numerical and exact results.
Trigonometric substitution | Integrate √(1−x²) over [0,1] | Estimate quarter-circle area by direct quadrature and substitution.
Improper integrals | Determine when the integral of x⁻ᵖ over [1,∞) converges | Plot cutoff dependence for p=0.8, 1, and 1.2.
Sequences | Prove convergence of aₙ=(1+1/n)ⁿ to e using logarithms | Compare direct and numerically stable evaluations.
Geometric series | Derive its finite sum and remainder for |r| below one | Measure how truncation depends on r.
Convergence tests | Classify the p-series and an alternating harmonic series | Compare partial-sum errors and bounds.
Power series | Find the radius of convergence of ∑nxⁿ | Test partial sums at interior and exterior points.
Taylor series | Derive the expansion of exp(−x²) and integrate termwise on [0,1] | Plot integral error by order.
Parametric curves | Derive the speed and arc length integrand of a cycloid | Compare numerical integration with the closed form for one arch.
Polar curves | Derive the area of one petal of r=sin(3θ) | Check with angular quadrature.
Applications of integration | Find the center of mass of a rod with linear density | Approximate it using discrete masses.
Numerical quadrature | Derive the composite midpoint rule for a uniform grid | Compare midpoint and trapezoid error rates on exp(x).
Series as models | Derive the leading error when sin θ is replaced by θ | Find numerically where relative error exceeds 1%.`,
`Classical Physics II · Electricity and Magnetism
Coulomb law | Derive the axial field of two equal point charges | Map the field and check the far-field limit.
Electric flux | Derive the field outside a uniformly charged sphere | Integrate numerical flux through spheres of two radii.
Potential | Derive the potential and field on the axis of a charged ring | Integrate ring segments and test the large-distance limit.
Capacitance | Derive energy stored in a parallel plate capacitor neglecting fringing | Sweep plate spacing at fixed charge and fixed voltage.
DC circuits | Derive currents in a two-loop resistive circuit | Solve the linear system and check power balance.
RC transients | Derive charging and discharging laws | Fit the time constant to a synthetic noisy trace.
Magnetic force | Derive cyclotron radius and frequency | Integrate planar motion and check speed conservation.
Biot–Savart | Derive the axial magnetic field of a circular current loop | Compare finite-segment integration at multiple resolutions.
Ampère’s law | Derive the field inside and outside an ideal long current-carrying cylinder | Plot the field and verify continuity at its wall.
Induction | Derive emf for a rotating loop in a uniform field | Differentiate the computed flux and estimate phase error.
Inductors | Derive the RL step response | Integrate it and check the magnetic energy at late times.
RLC circuits | Derive the natural frequencies and damping regimes of a series circuit | Simulate one trajectory in each regime.
AC power | Derive average power from sinusoidal current and voltage | Numerically average instantaneous power at three phase lags.
Maxwell overview | Derive the speed of electromagnetic waves in vacuum from Maxwell’s equations | Sample a plane wave and check E/B and energy flux.`,
`Multivariable and Vector Calculus
Vectors and surfaces | Derive the plane through three noncollinear points | Verify residuals on sampled points and plot the plane.
Partial derivatives | Compute the gradient and Hessian of x²+xy+2y² | Compare both with numerical differences.
Chain rule | Derive the time derivative of T(x(t),y(t)) for T=x²−y² | Compare along a circular path.
Tangent planes | Derive the linearization of z=exp(x+y) at the origin | Map approximation error on nested neighborhoods.
Constrained extrema | Find extrema of x+2y on the unit circle using multipliers | Verify by searching the angular parameter.
Double integration | Compute the mass of a unit disk of density 1+r² | Compare Cartesian and polar quadrature.
Jacobians | Derive the cylindrical and spherical volume factors | Estimate the volume of a spherical shell at two resolutions.
Triple integration | Derive the moment of inertia of a solid sphere | Verify by numerical integration over cylindrical shells.
Line integrals | Compute work around a circle in F=(−y,x) | Compare discrete line integration with the exact value.
Gradient fields | Prove path independence for F=∇(x²y) | Compare straight and piecewise paths with common endpoints.
Green’s theorem | Evaluate circulation of F=(−y,x) over an ellipse | Verify with an area integral.
Divergence theorem | Derive outward flux of F=(x,y,z) through a sphere | Sample surface normals and compare with the volume integral.
Stokes’ theorem | Compute circulation for F=(−y,x,0) around a tilted circle | Evaluate line and surface integrals independently.
Coordinate Laplacian | Derive the two-dimensional polar Laplacian by the chain rule | Compare Cartesian and polar evaluations on x²+y².`,
`Linear Algebra
Systems and elimination | Reduce a three-equation system and classify consistency | Recover the solution and check its residual.
Linear maps | Find the matrix for reflection about y=x followed by a rotation | Apply it to a grid and verify length preservation.
Subspaces | Find bases for the kernel and image of a rectangular rank-two map | Verify rank–nullity using an SVD.
Determinants | Derive the determinant as area scaling in two dimensions | Compare signed triangle areas under selected maps.
Orthogonality | Derive projection onto a line | Verify residual orthogonality for several vectors.
Gram–Schmidt | Derive an orthonormal basis for three independent vectors | Compare classical and modified algorithms on nearly dependent inputs.
Least squares | Derive the normal equations for a line fit | Compare QR and normal equations on a scaled noisy dataset.
Eigenvalues | Find eigenpairs of a symmetric 2×2 mass-spring matrix | Compare against a numerical eigensolver.
Diagonalization | Derive Aⁿ from the eigendecomposition of a diagonalizable matrix | Compare direct powers and predict dominant behavior.
Complex vector spaces | Prove Hermitian eigenvalues are real | Diagonalize a complex Hermitian matrix and check orthonormality.
Spectral theorem | Derive quadratic form extrema on the unit sphere | Verify through random sampling and an eigensolver.
SVD | Relate singular values to eigenvalues of AᵀA over the reals | Compare low-rank approximations and report Frobenius error.
Conditioning | Bound relative solution error from a right-hand-side perturbation | Measure amplification for nearly singular matrices.
Matrix exponentials | Derive a propagator for a real rotation generator | Compare exponential propagation with a discrete Euler step.`,
`Differential Equations and Mathematical Methods
First-order equations | Solve y′=−ky with a specified initial condition | Compare Euler and analytic decay over several step sizes.
Integrating factors | Solve y′+2y=sin t | Compare numerical transients and steady phase.
Second-order motion | Derive underdamped oscillator motion | Fit its decay envelope to simulated data.
Driven resonance | Derive the complex transfer function of a damped oscillator | Locate the amplitude maximum by a frequency sweep.
Systems | Solve a pair of coupled first-order equations by eigenmodes | Compare matrix exponentiation to integration.
Phase portraits | Linearize a nonlinear pendulum about both fixed points | Classify nearby trajectories numerically.
Fourier series | Derive the sine coefficients of a square wave | Reconstruct it and measure overshoot near a jump.
Fourier transform | Transform a Gaussian using differentiation or completing the square | Compare a discrete FFT with the analytic shape.
Laplace transforms | Solve a driven oscillator with a step input using Laplace transforms | Verify the initial and late-time response.
Boundary value problems | Find fixed-end eigenmodes of a uniform string | Diagonalize its finite-difference operator and compare frequencies.
Diffusion | Solve the 1D heat equation for a single sine mode | Test numerical decay and an explicit scheme’s stability limit.
Wave equation | Derive traveling-wave solutions and their superposition | Evolve a periodic pulse and report shape and phase errors.
Poisson equation | Solve 1D Poisson with constant source and zero boundary values | Measure resolution dependence of the discrete solution.
Nondimensionalization | Identify the dimensionless damping and driving groups for an oscillator | Collapse equivalent trajectories onto a common plot.`,
`Oscillations, Waves and Optics
Simple oscillators | Derive period and energy of a harmonic oscillator | Recover both from a simulated trajectory.
Coupled oscillators | Derive symmetric and antisymmetric modes for identical coupled masses | Excite each mode numerically and compare frequencies.
Standing waves | Derive allowed modes for a fixed-end string | Extract resonances from a numerical pluck.
Traveling waves | Derive phase and group velocities for ω²=ω₀²+c²k² | Track a narrow wave packet and compare its envelope speed.
Interference | Derive intensity from two coherent equal sources | Plot the fringe pattern and locate its minima.
Reflection and refraction | Derive Snell’s law from phase matching | Trace rays and determine the critical angle.
Polarization | Derive Malus’s law | Simulate three polarizers and compare with direct matrix multiplication.
Geometric optics | Derive the thin-lens equation with paraxial rays | Trace three rays and compare their image location.
Two-slit diffraction | Derive fringe spacing and the finite-slit envelope in the far field | Sample the pattern and fit slit spacing from peak locations.
Single-slit diffraction | Integrate the aperture field for uniform illumination | Compare discrete aperture summation with the sinc-squared profile.
Gratings | Derive principal maxima for N equally spaced slits | Measure how peak width scales with N.
Resolution | Derive the first-null scaling for a 1D rectangular aperture | Numerically compare summed intensities for two nearby incoherent sources.
Fourier optics | Show how a tilt shifts the far-field spectrum | Check the shift with FFTs of a sampled aperture.
Wave packets | Derive the width dependence of a Gaussian’s Fourier transform | Compare measured spectral widths for three pulse widths.`,
`Modern Physics and Special Relativity
Lorentz transformations | Derive invariant interval preservation for a 1D boost | Transform a set of events and verify invariance.
Relativity of simultaneity | Derive the time difference for two simultaneous separated events after a boost | Plot both sets of event coordinates.
Proper time | Derive time dilation from the interval | Numerically accumulate proper time along a piecewise constant-velocity trip.
Energy and momentum | Derive E²=p²c²+m²c⁴ from the four-momentum | Plot kinetic energy versus momentum and check its Newtonian limit.
Relativistic collisions | Derive the fixed-target threshold for two particles of mass m to produce three particles of mass m | Sweep beam energy and locate the threshold in s.
Blackbody radiation | Derive the Rayleigh–Jeans and Wien limits of Planck’s law | Plot both errors across dimensionless frequency.
Photoelectric effect | Derive stopping voltage versus frequency | Fit a synthetic experiment to recover h/e and work function.
Compton scattering | Derive wavelength shift using energy and momentum conservation | Plot recoil energy versus angle and check the endpoints.
Matter waves | Derive the electron wavelength including relativistic momentum | Compare Newtonian and relativistic wavelengths over accelerating voltages.
Bohr atom | Derive bound-state energies from Coulomb orbits and angular-momentum quantization | Generate the Balmer lines and identify the series limit.
Quantum probability | Normalize a Gaussian wave packet | Integrate its probability within one standard deviation on a grid.
Finite barriers | Derive the evanescent decay constant in a constant barrier | Compare exponential transmission scaling with exact rectangular-barrier matching.
Nuclear decay | Derive exponential survival and the half-life relation | Simulate random lifetimes and estimate uncertainty in the fitted half-life.
Spin measurements | Compute +z and −z measurement probabilities for a +x spin | Simulate repeated measurements and compare binomial uncertainty.`,
`Upper-Division Classical Mechanics
Variational principle | Derive the Euler–Lagrange equation for a varying endpoint-fixed path | Compare action values near the exact trajectory of a free particle.
Generalized coordinates | Derive the equations for a bead on a vertical circular hoop | Integrate and check energy conservation.
Constraints | Obtain the constraint force for a mass on a frictionless horizontal circular track | Check it from numerical centripetal acceleration.
Noether symmetry | Derive conserved angular momentum for a rotationally symmetric Lagrangian | Diagnose drift in a numerical central-force orbit.
Central potentials | Derive the radial effective potential for V=−k/r+α/r² | Find stable circular radii and integrate a precessing orbit.
Kepler problem | Derive the conic-section orbit equation for inverse-square attraction | Fit eccentricity and semilatus rectum from integration.
Normal modes | Solve the generalized eigenproblem for two coupled unequal masses | Predict and check modal periods.
Rigid bodies | Derive principal moments of a uniform rectangular block | Verify by discrete volume integration and diagonalization.
Euler equations | Linearize torque-free rotation about each principal axis | Simulate a perturbation about each axis and compare stability.
Hamiltonian mechanics | Legendre-transform the planar pendulum and derive its phase flow | Plot the numerical phase portrait, including near the separatrix.
Poisson brackets | Derive the brackets of angular-momentum components | Verify by symbolic differentiation or sampled finite differences.
Hamilton–Jacobi | Separate the 1D oscillator Hamilton–Jacobi equation | Recover its action integral by quadrature.
Action-angle variables | Derive the oscillator action and its frequency relation | Estimate dE/dJ numerically for the oscillator and a weak quartic perturbation.
Nonlinear dynamics | Linearize the pendulum at its unstable equilibrium | Compare early exponential separation with integration near the saddle.`,
`Upper-Division Electromagnetism
Vector analysis and Gauss’s law | Derive the field inside and outside a uniform charged sphere using Gauss’s law. | Integrate the flux on several spheres and compare the inferred enclosed charge.
Boundary conditions | Derive jumps of the electric field across surface charge | Use numerical potentials for two oppositely charged finite sheets and check the interior limit.
Method of images | Derive the grounded-plane solution for a point charge | Check boundary potentials and compare induced charge by surface integration.
Laplace equation | Separate variables in a rectangular Dirichlet problem with one nonzero edge | Compare a truncated sine series with a finite-difference solution.
Multipoles | Expand a localized potential through quadrupole order | Quantify truncation errors for a neutral four-charge arrangement.
Dielectrics | Derive normal displacement and tangential electric boundary conditions | Compute fields and stored energy for a layered capacitor.
Magnetostatics | Derive far-field dipole moment of a planar current loop | Compare segment integration with the dipole approximation.
Vector potential | Construct A for a constant B and verify its curl | Apply a gauge transformation and compare numerical curls.
Magnetic materials | Derive the equivalent surface current of a uniformly magnetized cylinder | Model its axial field as a stack of current loops.
Continuity | Derive local charge conservation from Maxwell’s equations | Check numerical continuity for a translating charge profile.
Poynting theorem | Derive field energy continuity with sources | Verify spatially averaged energy balance for a vacuum standing wave.
Electromagnetic waves and interfaces | Derive plane-wave dispersion in a lossless dielectric and normal-incidence Fresnel amplitudes between nonmagnetic media. | Sweep the refractive-index contrast and check reflected plus transmitted power.
Radiation | Derive the sin²θ angular power pattern of an oscillating electric dipole in the radiation zone | Integrate its normalized angular distribution numerically.
Relativistic electrodynamics | For a uniform electric field perpendicular to a boost, derive the transformed electric and magnetic fields from the field tensor. | Verify numerically that the two electromagnetic invariants are unchanged under several boosts.`,
`Quantum Mechanics I
Wave functions | Normalize exp(−a|x|) and compute ⟨x²⟩ | Check both with numerical quadrature.
Uncertainty | Derive position and momentum variance for a Gaussian | Verify using quadrature and an FFT.
Infinite well | Derive eigenstates and levels of a 1D box | Diagonalize a finite-difference Hamiltonian and report eigenvalue error.
Superposition | Derive the density of an equal superposition of the first two well states | Animate or plot several time slices and check normalization.
Harmonic oscillator | Derive the ladder algebra and energy spectrum | Construct finite ladder matrices and examine boundary truncation effects.
Finite well | Derive the even-parity bound-state matching condition | Solve it numerically and track levels versus well depth.
Scattering step | Derive reflection and transmission for E above a potential step | Sweep energy and verify probability current balance.
Tunneling | Match waves across a rectangular barrier | Plot transmission versus width and compare with the thick-barrier exponential.
Operators | Derive [x,p] on differentiable wave functions | Evaluate the relation on a Gaussian away from grid boundaries.
Commuting observables | Explain simultaneous diagonalization for commuting Hermitian operators | Verify with a constructed pair on a three-dimensional space.
Angular momentum and spin | Use the angular-momentum commutators to derive the ladder coefficients and specialize to spin one-half. | Compare a simulated Stern–Gerlach measurement along a tilted axis with the analytic probabilities.
Hydrogen | Derive the radial equation for a Coulomb potential from the Schrödinger equation | Solve numerically for the lowest s-wave energies and compare with the known n⁻² sequence.
Identical particles | Construct the normalized symmetric and antisymmetric spatial states of two particles in distinct orthogonal orbitals. | Evaluate the exchange operator and verify the predicted symmetry eigenvalues.
Symmetries and conservation | Show that parity commutes with the Hamiltonian of an even one-dimensional potential. Derive the corresponding dipole selection rule. | Diagonalize a symmetric well on a grid and verify the parity and dipole predictions.`,
`Thermodynamics and Statistical Mechanics
First law | Derive work and heat for reversible isothermal expansion of an ideal gas | Numerically integrate P(V) and verify ΔU=0.
Adiabatic processes | Derive PVᵞ=constant for a calorically perfect ideal gas | Integrate a reversible path and check energy balance.
Heat engines | Derive Carnot efficiency from reversible entropy transfers | Plot the cycle in P–V space and verify its net work.
Entropy | Derive ideal-gas entropy change for a general reversible path | Compare two different paths between the same endpoints.
Thermodynamic potentials | Derive a Maxwell relation from dF=−S dT−P dV | Test the equality through numerical derivatives of a smooth model F.
Heat capacities | Derive Cₚ−Cᵥ for an ideal gas | Compare heat required on isobaric and isochoric sample trajectories.
Microstates | Derive multiplicity for distributing excitations among distinguishable two-state sites | Plot ln Ω and show where it peaks.
Canonical ensemble | Derive the partition function and mean energy of a two-level system | Sample the energy distribution for three temperatures.
Fluctuations | Derive the canonical energy variance identity | Verify via finite differences and sampling.
Classical gases | Derive the Maxwell speed distribution from velocity components | Simulate speeds and compare a histogram and moments.
Quantum statistics | Derive mean occupation of a single ideal boson and fermion level | Plot both alongside the Boltzmann approximation.
Blackbody thermodynamics | Derive T⁴ scaling of photon energy density by nondimensionalizing the Planck integral | Estimate its dimensionless integral by quadrature.
Phase coexistence | Derive the Clapeyron relation from equal chemical potentials | Integrate an idealized vapor-pressure curve and check the limiting approximation.
Ising model | Compute the exact partition function for a four-spin periodic chain in zero field | Compare exact heat capacity with a Metropolis estimate.`,
`Quantum Mechanics II
Nondegenerate perturbation | Compute the leading quartic perturbation to oscillator ground energy | Compare with finite-basis diagonalization across weak couplings.
Degenerate perturbation | Diagonalize a perturbation restricted to a twofold degenerate subspace | Check exact splitting and leading errors in a three-state matrix.
Two-state mixing | Derive mixing angles and level repulsion near degeneracy | Fit the gap from simulated eigenvalue data and recover the coupling.
Hydrogen fine structure | Explain how the relativistic kinetic correction and spin–orbit coupling break part of the nonrelativistic degeneracy. | Plot fine-structure shifts calculated from the textbook expression for states in two principal shells.
Variational methods | Evaluate hydrogen trial energy using exp(−r/a) | Minimize numerically and verify E and a in atomic units.
WKB | Derive local oscillatory and evanescent WKB forms | Compare the leading barrier exponent with numerical transmission through a smooth barrier.
WKB quantization | Use the two smooth turning-point connection phases to derive the semiclassical bound-state quantization condition. | Compare WKB energies for a quartic well with converged numerical eigenvalues.
Partial waves | Relate the s-wave cross section to its phase shift | Compute a finite-well phase shift from radial matching and test low-energy behavior.
Born approximation | Transform a Gaussian potential to momentum space | Compute and compare differential cross sections at two incident momenta.
Time-dependent perturbation | Derive first-order excitation of a two-level system by a finite pulse | Compare against integrated dynamics and test weak-drive scaling.
Adiabatic dynamics | Derive the instantaneous eigenvalues of a two-level avoided crossing | Check final excitation for three sweep rates.
Spin precession | Derive precession under a constant magnetic field | Compare unitary and Bloch-vector evolution.
Selection rules | Derive the parity rule for electric dipole transitions in 1D | Compute oscillator dipole matrix elements and identify further zeros.
Density operators | Derive the reduced density matrix of a Bell state | Compute partial traces and compare global and subsystem purities.`,
`Experimental Physics and Data Analysis
Measurement uncertainty | Derive the standard error of an independent mean | Simulate repeated samples and check interval coverage.
Propagation | Linearize uncertainty propagation for a product with correlated inputs | Compare with a Monte Carlo estimate.
Calibration | Derive weighted least-squares estimates for a linear calibration | Fit synthetic sensor data and inspect residuals.
Uncertainty estimation | Derive unbiased sample variance from the residual degrees of freedom | Compare repeated-sample variance and bootstrap intervals.
Timing a pendulum | Derive an estimator for g from period and length | Fit measured or synthetic trials and propagate length and timing uncertainty.
Exponential response | Derive the linearized and nonlinear models for RC decay | Compare their parameter estimates under additive voltage noise.
Frequency estimation | Derive Nyquist’s sampling condition for a sinusoid | Demonstrate aliasing and recover frequency in a well-sampled trace.
Counting experiments | Derive Poisson mean and variance from its probability law | Simulate counts and check the regime where Gaussian intervals become reasonable.
Resolution and binning | Derive idealized quantization error variance for a uniform residual | Vary bin width and estimate its impact on a fitted mean.
Optical measurement | Derive the wavelength estimate from a grating at normal incidence | Fit measured or synthetic peak angles including angle uncertainty.
Model comparison | Derive a likelihood-ratio statistic for nested linear Gaussian models with common known variance | Compare linear and quadratic fits on synthetic data and test sensitivity to noise.
Systematic effects | Derive bias from a constant time offset in a time-of-flight measurement | Simulate multiple distances and estimate the offset with the physical parameter.
Reproducibility | Derive the weighted mean for independent observations with known unequal variances | Rebuild the fit from a CSV with declared units and reproduce an uncertainty plot.
Reporting | Derive the uncertainty of a difference of two independent fitted quantities | Produce a figure and concise results paragraph comparing them.`,
`Relativity and Computational Physics Capstone
Spacetime intervals | Derive classification of event separations using the Minkowski metric | Plot a light cone and verify invariance under two boosts.
Rapidity | Derive relativistic velocity addition via rapidity | Compare chained boosts with the classical sum for a range of speeds.
Proper-time trajectories | Derive proper time for a uniformly accelerated segment | Integrate numerical inertial coordinate samples and compare.
Equivalence principle | Derive weak-field gravitational redshift to first order in potential difference | Compare with the exact static Schwarzschild expression at large radii.
Metrics | Derive spatial distance along a radial line of a fixed Schwarzschild time slice outside the horizon | Compare quadrature with coordinate distance over several intervals.
Connections | Derive the polar-plane Christoffel symbols from the metric | Recover a straight Cartesian trajectory from integrated polar equations.
Conserved geodesic quantities | Derive E and L from the symmetries of the Schwarzschild equatorial geodesic Lagrangian | Verify conservation during an exterior trajectory.
Radial motion | Derive the radial effective potential for null Schwarzschild geodesics | Plot it and locate its maximum independently.
Photon sphere | Derive the circular photon-orbit radius and critical impact parameter | Compare with a bracketed capture–escape transition.
Timelike orbits | Derive the allowed energy and angular momentum of a circular Schwarzschild orbit | Test a stable circular orbit at several timestep tolerances.
Weak-field orbits | Obtain the leading Schwarzschild term in the orbit equation for timelike motion | Estimate periapsis advance numerically and compare across two weak-field orbits.
Cosmological expansion | Derive redshift from the scale-factor ratio for photons in FLRW | Integrate the comoving radial light-path distance for a matter-only scale factor.
Numerical consistency | Derive a null-constraint residual for planar Schwarzschild rays | Compare it at two solver tolerances, stopping outside the coordinate singularity.
Capstone verification | Derive a dimensionless scaling to remove M from a Schwarzschild observable | Rerun the calculation for multiple masses and demonstrate scaling collapse.`
];

// Resource, placement diagnostic, midterm, final, project title and project brief.
const undergraduatePlans = [
  ['OpenStax · Calculus Volume 1', 'https://openstax.org/details/books/calculus-volume-1',
    'For f(x)=x²−3x, find the secant slope between x=2 and x=2+h. Evaluate its limit as h approaches zero and explain what it measures.',
    'Find and classify extrema of f(x)=x³−3x on [−2,3]. Check your candidate list with a grid and explain why the grid alone cannot prove global optimality.',
    'Use the fundamental theorem to compute the work of F(x)=x² exp(−x) over [0,2] by integration by parts. Compare numerical approximations on three grids.',
    'How accurate are numerical slopes?', 'Use a function with a known derivative to compare one-sided and central differences. Sweep step size and explain truncation and roundoff.'],
  ['OpenStax · University Physics Volume 1', 'https://openstax.org/details/books/university-physics-volume-1',
    'A 2 kg block starts at rest under a constant horizontal 6 N net force for 4 s. Find acceleration, displacement and final kinetic energy.',
    'Derive acceleration for two masses connected by a light string, one on a frictionless table and one hanging. Verify the speed after 0.5 m of travel using both integration and energy.',
    'Derive acceleration for a uniform solid disk rolling down an incline without slipping. Calculate the minimum static friction coefficient and compare a simulated disk and hoop.',
    'Drag in projectile motion', 'Compare no-drag, linear-drag and quadratic-drag trajectories. Test solver convergence and quantify how the range-maximizing angle changes with drag strength.'],
  ['OpenStax · Calculus Volume 2', 'https://openstax.org/details/books/calculus-volume-2',
    'Integrate x cos x on [0,π/2] by parts and explain how you chose u and dv.',
    'Classify convergence of ∫₁^∞ x⁻ᵖ dx, then compute the integral for p=2. Give an exact tail bound and test cutoff choices numerically.',
    'Use a Taylor series to estimate ∫₀¹ sin(x²) dx. Bound truncation error and confirm by independent quadrature.',
    'Approximating a non-elementary integral', 'Compare series and composite quadrature for the Gaussian integral on finite intervals. Report error versus computational work and identify a useful regime for each method.'],
  ['OpenStax · University Physics Volume 2', 'https://openstax.org/details/books/university-physics-volume-2',
    'Two 2 Ω resistors are in parallel across a 6 V source. Derive total current and dissipated power from circuit laws.',
    'Derive the potential and field on the axis of a ring. Approximate the ring with discrete charges at an off-axis point and test numerical convergence.',
    'Derive the underdamped response of a series RLC discharge with an initially charged capacitor. Compare periods for two resistances and verify the energy balance.',
    'Estimate an RC time constant', 'Use measured or synthetic capacitor-voltage data to estimate the time constant with uncertainty. Compare a direct nonlinear fit with a log-linear fit and inspect residuals.'],
  ['OpenStax · Calculus Volume 3', 'https://openstax.org/details/books/calculus-volume-3',
    'Find the gradient of f=x²+3xy+y² at (1,0), then compute its directional derivative toward (2,2).',
    'Find extrema of x²+2y² subject to x²+y²=1 and verify by parameterizing the circle. Compute the integral of that function over the unit disk.',
    'Apply the divergence theorem to F=(x²,y²,z²) on the unit cube in the first octant. Compare direct flux with volume quadrature.',
    'Testing flux identities numerically', 'Compute flux through a closed surface and the divergence integral for two smooth fields. Compare convergence and explain how geometry or sampling affects the result.'],
  ['MIT OpenCourseWare · Linear Algebra', 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/',
    'Solve x+y=3 and 2x−y=0. Explain what changes when the second equation is replaced with 2x+2y=5.',
    'Find the null space and column space of the matrix with rows (1,2,3) and (2,4,6). Project a vector onto the column space and verify the least-squares residual condition.',
    'Diagonalize the matrix with rows (2,1) and (1,2), then derive its exponential. Compare direct exponential propagation with spectral propagation.',
    'Recovering normal modes from data', 'Model a small coupled oscillator chain with a symmetric stiffness matrix. Predict normal modes and recover frequencies from time series. Explain unresolved peaks and conditioning.'],
  ['MIT OpenCourseWare · Differential Equations', 'https://ocw.mit.edu/courses/18-03-differential-equations-spring-2010/',
    'Solve y′=−2y, y(0)=3. Write one forward-Euler step and give the exact value at t=0.1.',
    'Solve a damped oscillator driven by sin t using a particular solution plus transients. Compare numerical phase lag with your prediction.',
    'Solve the fixed-end heat equation for a sum of two sine modes. Verify spectral decay and explain numerical instability above the explicit timestep limit.',
    'Model a diffusing heat pulse', 'Build a finite-difference heat solver, validate it on an exact mode, then compare several localized initial pulses. Report spatial and temporal convergence and boundary effects.'],
  ['OpenStax · Optics and Wave Physics', 'https://openstax.org/details/books/university-physics-volume-3',
    'Find the first three frequencies of a 1 m string fixed at both ends with wave speed 40 m/s.',
    'Find the frequencies and eigenvectors of two identical masses connected by an inter-mass spring and two identical wall springs. Recover both frequencies from a numerical displacement trace.',
    'Derive far-field intensity for two identical rectangular slits illuminated in phase. Identify the condition for missing orders and verify by numerical aperture summation.',
    'Infer an aperture from diffraction', 'Generate or record a diffraction pattern and estimate slit width from minima and from a full-profile fit. Compare uncertainty and discuss when the far-field model is valid.'],
  ['OpenStax · Modern Physics', 'https://openstax.org/details/books/university-physics-volume-3',
    'For a clock moving at speed 0.6c across 12 light-seconds in a laboratory frame, find elapsed coordinate time and proper time.',
    'Transform an emission and absorption event connected by a light ray under a 0.6c boost. Derive the transformed time separation and verify the spacetime interval.',
    'Derive the hydrogen Balmer wavelengths from energy levels. Use synthetic noisy spectral lines to recover the Rydberg constant and report uncertainty.',
    'Where do classical blackbody approximations fail?', 'Model Planck spectra across temperatures and find where the Rayleigh–Jeans and Wien approximations fall within 5%. Show how the error curves scale with temperature.'],
  ['Tong · Classical Dynamics', 'https://davidtong.org/teaching/classical-dynamics/',
    'Write the planar pendulum Lagrangian from kinetic and potential energy and recover the linearized equation.',
    'Derive the orbit equation for V(r)=−k/r+α/r² and predict precession. Measure successive periapses for one weakly perturbed numerical orbit.',
    'Linearize torque-free motion about the intermediate principal axis. Predict an instability timescale and test it using conserved angular momentum and energy.',
    'Symmetries and long-term orbit accuracy', 'Compare ordinary and symplectic integration on a central-force orbit. Measure angular momentum drift, energy error and periapsis error over many periods.'],
  ['Tong · Electromagnetism', 'https://davidtong.org/teaching/electromagnetism/',
    'For V(x,y,z)=x²−y², find E, div E and curl E. Say whether the potential solves Laplace’s equation.',
    'Solve the point-charge problem outside a grounded conducting plane with images. Verify boundary conditions numerically and integrate induced charge over expanding disks.',
    'Derive the fields and energy balance for a wave normally incident on a lossless nonmagnetic dielectric. Then boost a vacuum plane wave along its direction of propagation and check the transformed frequency and field magnitudes.',
    'Electrostatic boundaries and field concentration', 'Solve a two-dimensional Laplace problem with a piecewise boundary voltage. Verify against a separable benchmark and distinguish mesh-dependent corner fields from robust interior results.'],
  ['MIT OpenCourseWare · Quantum Physics I', 'https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/',
    'Normalize ψ(x)=A sin(πx/L) on [0,L] and compute the probability of finding the particle in the left half.',
    'Derive the states of an infinite well and the density of a superposition of levels 1 and 3. Verify normalization and the beat frequency numerically.',
    'Separate the Coulomb Hamiltonian in spherical coordinates and explain the roles of radial and angular quantum numbers. Then construct a two-particle state with definite exchange parity and use parity symmetry to identify a forbidden dipole transition.',
    'Bound-state energies in a finite well', 'Solve for bound states using matching and a grid Hamiltonian. Compare energies over several well depths, and explain threshold and finite-domain effects.'],
  ['Tong · Statistical Physics', 'https://davidtong.org/teaching/statistical-physics/',
    'A monatomic ideal gas expands isothermally from V to 2V. Derive the work done by the gas and the heat it absorbs.',
    'Derive the work, heat and entropy changes of a reversible ideal-gas Carnot cycle. Compare numerical P–V area with net work.',
    'Derive the canonical heat capacity of N independent two-state systems. Compare the analytic peak with a sampling estimate and report sampling error.',
    'Thermal fluctuations in a small spin chain', 'Compare exact enumeration with Metropolis sampling for a periodic Ising chain. Quantify equilibration, correlation in samples and temperature dependence.'],
  ['MIT OpenCourseWare · Quantum Physics II', 'https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/',
    'Compute the eigenvalues of a two-state Hamiltonian with diagonal entries 0 and Δ and real off-diagonal entry g. Expand for small g/Δ.',
    'Calculate the first-order quartic correction for the oscillator ground state. Use basis diagonalization to measure residual error across weak positive couplings.',
    'Compare the first Born approximation with partial-wave reasoning at low momentum. Then derive the leading transition probability for a weak finite pulse applied to a two-level system and compare it with exact numerical evolution.',
    'When does perturbation theory lose accuracy?', 'Choose a perturbed oscillator or finite coupled-level system. Compare analytical corrections and converged exact calculations, and map errors across coupling and level separation.'],
  ['MIT OpenCourseWare · Junior Lab', 'https://ocw.mit.edu/courses/8-13-14-experimental-physics-i-ii-junior-lab-fall-2016-spring-2017/',
    'Five independent measurements have sample standard deviation 0.20 s. Compute the standard error and explain what an offset shared by all readings would do.',
    'Fit a calibration line with unequal known measurement variances. Derive the weighted criterion, report parameter uncertainty and explain one diagnostic plot.',
    'Use a synthetic or measured decay trace to compare a single exponential with an exponential plus constant offset. Justify your fit, uncertainty and treatment of residuals.',
    'Measure a physical parameter with an error budget', 'Choose a pendulum, RC circuit, or diffraction setup. Collect repeated measurements where feasible, document calibration, estimate a parameter and separate random and systematic uncertainty. Clearly label any synthetic data.'],
  ['Tong · General Relativity', 'https://www.davidtong.org/teaching/general-relativity/',
    'Using signature (−,+), classify the separation of two events with cΔt=3 m and Δx=5 m. Verify the classification after a boost with speed 0.6c.',
    'Derive the radial proper distance integral outside a Schwarzschild mass and the frequency ratio for two static observers. Compare each with its weak-field limit numerically.',
    'Derive the Schwarzschild photon-sphere radius and critical impact parameter. Verify by ray integration and report the sensitivity to integration and classification tolerances.',
    'A reproducible Schwarzschild ray study', 'Bracket the capture threshold at several launch radii with controlled initial data. Compare to the analytic critical impact parameter, report convergence and hand off the validated solver to graduate General Relativity.']
];
const undergraduateCourses = undergraduateUnits.map((unit, index) => {
  const [title, ...lines] = unit.split('\n');
  const [resource, url, question, , , , brief] = undergraduatePlans[index];
  const weeks = lines.map(line => {
    const [title, hand, code] = line.split(' | ');
    return {title, hand, code};
  });
  return {
    title, weeks, resources: index === 7
      ? [[resource, url], ['OpenStax · Mechanics and Mechanical Waves', 'https://openstax.org/details/books/university-physics-volume-1']]
      : [[resource, url]],
    topics: [[1, 4], [5, 9], [10, 14]].map(([start, end]) =>
      'Weeks ' + start + '–' + end + ' · ' + weeks.slice(start - 1, end).map(week => week.title).join(', ') + '.'),
    diagnostic: [question],
    milestone: brief
  };
});
const weeklyAssignments = undergraduateCourses.map(course => course.weeks);
const courseAssessments = undergraduatePlans.map(([, , , midterm, final, title, brief]) => ({
  midterm: [midterm], final: [final], project: [title, brief]
}));
