// One short, independently solvable warm-up for every published week.
// Keep these blocks in the order of read-course-materials.cjs.
export const weeklyPractice = {
  undergraduate: [
`Determine whether (x² − 4)/(x − 2) has a removable discontinuity at 2, and give its continuous extension.
Choose a constant c that makes the function cx + 1 for x below 2 and x² otherwise continuous at 2.
Use the derivative definition to differentiate 1/x at x = 1.
Differentiate exp(x²) sin x and evaluate the derivative at x = 0.
Find the tangent to x² + y² = 25 at (3,4).
A cube’s side increases at 2 cm/s. Find the rate of change of volume when its side is 5 cm.
Find the largest area of a rectangle of perimeter 24.
Find the quadratic Taylor polynomial of cos x and the first omitted nonzero term.
Find a function with derivative 3x² − 2 and value 4 at x = 1.
Write a right-endpoint sum for the integral of x from 0 to 1 and simplify it.
Differentiate the integral of cos t from 0 to x² without evaluating it first.
Evaluate the integral of 2x cos(x²) from 0 to 1.
Find the area bounded by y = x and y = x².
Find the work required to extend a spring with restoring force of magnitude 40x from 0 to 0.2 m.`,
`Resolve a 10 N force angled 30 degrees above the horizontal into components and check its magnitude.
A cart starts at 2 m/s and accelerates at 3 m/s² for 4 s. Find its displacement.
Draw the free-body diagram for a 5 kg block on a frictionless 30-degree incline and find its acceleration.
Find the minimum static friction coefficient that prevents sliding on a 20-degree slope.
Find the maximum height of a ball launched vertically at 8 m/s using energy conservation.
Calculate the final velocity of two equal-mass carts that stick after a head-on collision at 3 m/s and 1 m/s.
Compute the centripetal acceleration of a point moving at 4 m/s on a circle of radius 2 m.
Compare the moments of inertia of a hoop and a uniform disk of equal mass and radius.
For a wheel of radius 0.25 m rolling without slip at 2 m/s, find its angular speed.
Find the new angular speed when a rotating skater halves the moment of inertia at negligible external torque.
Find the ratio of circular orbital periods at radii R and 4R around the same central mass.
Find the reaction forces on a simply supported 4 m beam with a 100 N point load 1 m from the left end; neglect beam weight.
Find the period of a 0.5 kg mass on a 32 N/m spring.
For linear drag, compare terminal speeds of two falling masses in a 2:1 ratio with the same drag coefficient.`,
`Evaluate the integral of x cos x from 0 to π by parts.
Decompose 1/[(x+1)(x+2)] into partial fractions.
Choose a trigonometric substitution for the integral of the square root of 9 minus x².
Determine for which real p the integral of x to the power −p from 1 to infinity converges.
Find the limit of (3n+1)/(2n−5) and bound its distance from the limit for n at least 10.
Find the sum of a geometric series starting at 3 with ratio 1/4.
Decide convergence of the series whose nth term is 1/(n²+1) using comparison.
Find the radius of convergence of the power series with coefficients 1/n and check both endpoints.
Use the cubic Taylor polynomial of sin x to approximate sin(0.1) and bound the error.
Find dy/dx at t = 1 for x = t² and y = t³.
Convert the polar curve r = 2 cos θ to a Cartesian equation.
Set up a shell-method integral for rotating the region under y = x on [0,1] about the y-axis.
Approximate the integral of x² on [0,1] using the trapezoidal rule with two equal panels.
Estimate the error after four terms of the alternating harmonic series.`,
`Combine the axial electric fields of two equal point charges at their midpoint.
Find the electric flux through a closed sphere enclosing a single 2 nC charge in vacuum.
Find the electric potential halfway between opposite charges of equal magnitude.
Find the energy stored in a 10 microfarad capacitor charged to 5 V.
Find the current through each of two 6 ohm resistors connected in parallel to an ideal 12 V source.
Find the time constant of a 2 kilohm resistor and a 10 microfarad capacitor in series.
Find the magnitude and direction of the magnetic force on a positive charge moving parallel to the field.
Determine the axial field direction at the center of a counterclockwise current loop viewed from above.
Use Ampère’s law to compare the field of a straight wire at distances r and 3r.
Find the average induced emf magnitude of a 20-turn loop whose per-turn flux falls by 0.01 Wb over 0.2 s.
Find the energy in a 2 H inductor carrying 3 A.
Find the undamped resonant angular frequency for a 1 H inductor and 0.01 F capacitor.
Find the rms voltage and mean dissipated power for a 10 V peak sinusoid across a 5 ohm resistor.
Find the magnetic-field amplitude and direction of a vacuum plane wave from its electric field and propagation direction.`,
`Find a normal vector to the plane through (0,0,0), (1,0,0), and (0,2,1).
Compute both mixed second partial derivatives of x²y + xy².
Differentiate x² + y² along x = cos t and y = sin t.
Find the tangent plane to z = x² + y² at (1,2,5).
Use a Lagrange multiplier to find extremes of x+y on the unit circle.
Evaluate the integral of xy over the unit square in either order.
Compute the Jacobian for x = r cos θ and y = r sin θ.
Find the volume of a solid cylinder of radius 2 and height 3 by triple integration.
Evaluate the line integral of F = (y,x) along the segment from (0,0) to (1,1).
Find a potential for F = (2x,2y) and compute work from (0,0) to (1,2).
Use Green’s theorem to find the circulation of F = (−y,x) around the unit circle.
Compute the outward flux of F = (x,y,z) through the unit sphere.
Use Stokes’ theorem to relate the circulation of F = (−y,x,0) around the unit circle to a disk integral.
Compute the planar Laplacian of x²+y² and check it in polar coordinates.`,
`Solve x+y=3 and x−y=1 by elimination and verify the residual.
Find the matrix of reflection across the x-axis and its composition with itself.
Give a basis for the null space of the row matrix (1,2,3).
Find the determinant of the matrix with rows (2,1) and (3,4).
Project (2,1) onto the line spanned by (1,1) and verify residual orthogonality.
Apply Gram–Schmidt to (1,1,0) and (1,0,1).
Fit y = a + bx by least squares to (0,1), (1,2), and (2,2).
Find the eigenpairs of the matrix with rows (2,1) and (1,2).
Give a matrix with a repeated eigenvalue that cannot be diagonalized and explain why.
Compute the Hermitian inner product of (1,i) with (i,1) and check conjugate symmetry.
Show that the quadratic form of a diagonal matrix with positive diagonal entries is positive away from zero.
Find the singular values of the diagonal matrix with entries 3 and −2.
Compare the 2-norm condition numbers of diagonal matrices with entries (1,1) and (1,0.01).
Calculate the exponential of a nonzero 2 by 2 matrix A satisfying A² = 0 using its series.`,
`Solve y′ = −2y with y(0) = 3.
Find an integrating factor and solve y′ + y = 1 with zero initial value.
Classify a damped oscillator with characteristic polynomial r²+2r+5 and find its damped frequency.
For x′′ + x = cos t, derive one resonant particular solution.
Solve the uncoupled system x′ = −x and y′ = 2y and classify the origin.
Find and classify the fixed points of x′ = x(1−x).
Find the first nonzero sine coefficient of an odd square wave of period 2π and values ±1.
Use a change of variables to derive the Fourier scaling relation.
Use a Laplace transform to solve y′ + y = 1 with y(0) = 0.
Find the first two eigenfunctions of y′′ + λy = 0 on [0,1] with zero endpoint values.
For a heat equation sine mode with wavenumber k, derive its decay rate.
Check directly that a right-moving twice-differentiable profile solves the one-dimensional wave equation.
Solve u′′ = −1 on [0,1] with zero endpoint values.
Choose dimensionless position and time for an undamped harmonic oscillator and write its dimensionless equation.`,
`Find the angular frequency and turning points from a stated harmonic oscillator energy E, mass m, and stiffness k.
For two identical oscillators coupled by a spring, explain why the in-phase mode leaves the coupling spring unstretched.
Find the lowest three resonant frequencies of a string of length 1 m with wave speed 20 m/s.
For the dispersion relation ω = ak² with a positive, find phase and group velocities.
Find the first destructive-interference path difference for two coherent in-phase sources.
Find the critical angle from refractive index 1.5 into air.
Use Malus’s law to find the transmitted fraction for a linearly polarized beam passing through an analyzer at 60 degrees.
Find image location and magnification for an object at twice the focal length of a converging lens.
Find the small-angle fringe separation on a screen at distance L from two slits separated by d.
Find the angle of the first single-slit minimum when slit width is ten wavelengths.
Find the highest observable diffraction order for a grating spacing of 3.4 wavelengths.
Determine how diffraction-limited angular resolution scales when aperture diameter doubles at fixed wavelength.
Explain how shifting an aperture laterally changes Fourier amplitude and intensity.
For ω = ck + ak², calculate the group velocity at a carrier wavenumber and explain the sign of dispersion.`,
`Find the Lorentz factor at speed 0.6c and check the invariant interval for a boost along x.
For simultaneous events separated by 1 light-second, find their transformed time separation at 0.6c.
Compare elapsed proper time and laboratory time for a clock moving at 0.8c for 10 lab seconds.
Find the kinetic energy in units of rest energy for γ = 2.
Use momentum conservation to find the recoil energy relation for two equal masses after an elastic collinear collision of one with the other at rest; identify the trivial and exchanged outcomes.
Explain how the peak wavelength of a blackbody changes when its temperature doubles.
Find the stopping potential for photons of 4 eV incident on a surface with work function 2.5 eV.
Find the Compton wavelength shift for backscattering.
Compare de Broglie wavelengths at momenta p and 4p.
Compute the energy of a photon absorbed in hydrogen from n=1 to n=2 using Eₙ = −13.6 eV/n².
Normalize a constant wave function on an interval of length L and find the probability in its first quarter.
Explain how the exponential tunneling factor changes when the width of a rectangular barrier doubles.
Find the surviving fraction after three half-lives.
Find the probabilities for measuring the z component of a spin prepared in the +x state.`,
`Derive the Euler–Lagrange equation for L = mẋ²/2 − kx²/2.
Use polar coordinates to express kinetic energy for a planar point mass and identify the conjugate angular momentum.
Write a constraint for a particle on a fixed circle and identify the direction of the constraint force.
Identify the cyclic coordinate and conserved quantity in an azimuthally symmetric Lagrangian.
Find the stable circular-orbit condition from the first and second derivatives of an effective potential.
Use Kepler’s third law to compare orbital periods for two ellipses whose semimajor axes differ by a factor of four.
Find the center-of-mass mode of two equal particles connected only by one spring.
Use the parallel-axis theorem to relate the moments of a uniform rod about its center and one end.
Name the steady torque-free rotation axes of an asymmetric rigid body and identify the unstable one.
Obtain the Hamiltonian of a harmonic oscillator by a Legendre transform.
Compute the Poisson brackets of x and p with x²+p² in one dimension.
Separate the time dependence in the Hamilton–Jacobi equation for a time-independent one-dimensional Hamiltonian.
Relate the oscillator action variable to energy and angular frequency under the convention J = integral of p dx divided by 2π.
Linearize x′′ = −sin x at the stable and unstable equilibria and classify the linearized motion.`,
`Use symmetry and a Gaussian cylinder to obtain the field of an ideal infinite line charge.
Find the jump in normal electric field across a charged plane in vacuum and state what happens to the tangential component.
Choose an image charge for a point charge above a grounded infinite plane and check the plane potential.
Verify that x² − y² is harmonic in the plane and state conditions for uniqueness in a bounded domain.
Determine which of monopole and dipole moments vanish for equal opposite charges on the z-axis.
Find the bound surface charge for a uniformly polarized sphere in terms of the angle from its polarization axis.
Find the axial field at the center of a circular loop by Biot–Savart symmetry.
Compute the curl of A = (−By/2,Bx/2,0) and add a gradient that leaves it unchanged.
Find the bound surface current on the lateral surface of a uniformly axially magnetized cylinder.
Integrate the continuity equation over a fixed region and interpret each term.
Compute the time-averaged Poynting flux of a monochromatic plane wave in vacuum.
Find the normal-incidence reflection coefficient in power for light from vacuum into a nonmagnetic medium of index 1.5.
Find the angle of maximum radiation for an oscillating electric dipole and explain why its axis is dark.
For a pure electric field parallel to a Lorentz boost, state the transformed fields and verify one field invariant.`,
`Normalize ψ(x) proportional to sin(πx/L) on [0,L].
Use the uncertainty inequality to bound momentum spread for position spread σ.
Compare the ground and first excited energies of an infinite square well.
Write the time-dependent relative phase of a superposition of two stationary states.
Evaluate the ground-state expectation of x² for a harmonic oscillator using ladder operators.
State the continuity conditions at a finite potential step for a particle of constant mass.
Use flux conservation to relate reflection and transmission for a one-dimensional potential step.
Compare decay constants for two rectangular barriers with heights V and 2V at a fixed energy below V.
Evaluate the commutator of x and momentum acting on a differentiable test function.
Explain why eigenvectors of a Hermitian operator with distinct eigenvalues are orthogonal.
Find the probability to measure spin down along z in the +x eigenstate.
List allowed orbital angular momentum values in the n=3 hydrogen shell.
Explain what happens to an antisymmetrized spatial product when both one-particle orbitals coincide.
Use parity to decide whether a position matrix element between two even states can be nonzero.`,
`For heat added of 300 J and work done by a system of 120 J, calculate its change in internal energy.
Show how pressure scales with volume along a reversible adiabatic path for a monatomic ideal gas.
Find the Carnot efficiency between reservoirs at 600 K and 300 K.
Compute the entropy change for reversible isothermal doubling of the volume of n moles of ideal gas.
From dF = −S dT − P dV, derive a Maxwell relation.
Explain the difference between heat capacities at constant pressure and volume for an ideal gas.
Count microstates of four distinguishable two-state spins with two spins up.
Write the partition function and mean energy of a two-level system with energies zero and ε.
Derive the relation between energy variance and the second derivative of log partition function with respect to inverse temperature.
Explain how the most probable speed and rms speed scale with particle mass at fixed temperature.
Evaluate Fermi–Dirac occupation at energy equal to chemical potential.
Compare blackbody radiative powers per unit area at temperatures T and 2T.
Use the Clapeyron relation to predict the sign of the pressure dependence of melting temperature for ice.
Write the energies and multiplicities of a two-spin Ising interaction with zero external field.`,
`Find the first-order energy shift when a constant is added to a Hamiltonian.
Diagonalize a perturbation proportional to σx in a two-dimensional degenerate subspace.
For a two-level Hamiltonian with energy gap Δ and off-diagonal coupling g, find its eigenvalue separation.
Derive the angular-momentum eigenvalue of L·S in terms of J², L², and S².
Explain why the expectation of a normalized trial state cannot lie below the ground energy.
Identify classical turning points for a harmonic oscillator at a specified positive energy.
Use the WKB quantization integral to recover the oscillator level spacing.
State the low-momentum s-wave contribution to the total cross section in terms of its phase shift.
Find the Fourier transform of a spatial delta potential and relate it to the Born approximation.
State which terms of a cosine drive are near resonance for a transition with positive frequency.
Explain why a closing gap undermines a standard adiabatic approximation.
Find the precession frequency of a spin in a uniform z-directed magnetic field with a given gyromagnetic ratio.
Use parity to determine whether an electric dipole transition between even-parity states is allowed.
Compute the purity of a maximally mixed qubit and compare it with that of any pure qubit.`,
`Compute the mean and standard error of three independent values 9, 10, and 11.
Propagate independent small relative uncertainties through a product.
Find the slope and intercept of a calibration through (0,1) and (2,5); interpret the zero offset.
Explain how a sample standard deviation differs from the uncertainty of the sample mean.
Derive how a small error in timing affects the period-based estimate of g for a pendulum of fixed length.
Find the time-constant estimate from a decay that falls to half its initial value in 4 s.
Determine whether a 75 Hz signal can be uniquely recovered by uniform sampling at 100 Hz without prior band information.
Compute the Poisson standard deviation when the expected count is 100.
Explain how changing histogram bin width affects the appearance of a two-peak distribution.
Using a grating relation, calculate the first-order angle for wavelength λ and spacing 2λ.
Explain why adding a fitted parameter always weakly reduces in-sample least-squares residuals.
Give a calibration design that distinguishes a constant offset from a gain error.
Specify the minimum information needed to reproduce a stated linear fit from raw measurements.
Report 9.783 with an uncertainty of 0.126 to a consistent decimal place and state what the interval means.`,
`Classify a spacetime interval with cΔt = 3 m and Δx = 5 m.
Express the velocity of a composed pair of same-direction boosts with speeds 0.6c and 0.6c using rapidities.
Compute proper time for two equal laboratory-time legs at speeds 0 and 0.6c.
Find the leading ratio of frequencies between heights separated by h in a uniform weak gravitational field.
For a constant-radius equatorial circle in Schwarzschild coordinates, find its proper circumference.
Compute the nonzero connection coefficients for the flat plane in polar coordinates.
Use stationarity and axisymmetry to identify two conserved covariant geodesic momentum components.
Explain why a turning point has vanishing radial velocity without requiring vanishing radial acceleration.
Identify which extremum of the Schwarzschild null effective potential gives the photon sphere and classify its stability.
Evaluate the sign of the radial stability criterion for timelike circular orbits just inside and outside 6M.
State how the Schwarzschild periapsis advance scales with semilatus rectum at fixed mass.
Relate observed redshift to scale factors at emission and observation.
Write a scalar null-condition residual and explain how to compare it across solver tolerances.
Use units with G = c = 1 to identify dimensionless versions of radius and impact parameter at fixed mass.`,
  ],
  graduate: [
`Construct the two spectral projectors of σz and verify idempotence and completeness.
Prove that norm is conserved under a Hermitian time-independent Hamiltonian.
Determine the allowed total angular momenta obtained by adding spin 1 and spin one-half.
Use the Pauli algebra to derive the rotation operator around z for spin one-half.
For a purely off-diagonal two-state perturbation with nonzero unperturbed splitting, show why the first-order energy shifts vanish.
Identify the projected operator that must be diagonalized to split a degenerate eigenspace.
Prove the variational upper bound by expanding a trial state in an energy eigenbasis.
Integrate a constant weak drive over a finite rectangular time window and identify the resulting frequency scale.
Compute the population in each new energy eigenstate immediately after a sudden basis-changing quench.
For a central potential, explain why the first Born amplitude depends only on momentum-transfer magnitude.
Compute the reduced density matrix of one qubit in a Bell pair and its eigenvalues.
Construct normalized symmetric and antisymmetric combinations of two orthogonal one-particle states.
Find the minimum gap in an avoided crossing with a linearly swept diagonal splitting.
Explain how a unitary propagator can still have a numerical phase error and give an observable sensitive to it.`,
`Show that adding a total time derivative to a Lagrangian with fixed endpoints leaves the equations unchanged.
Derive the effective radial potential for motion in an inverse-square central force.
Show that the divergence of canonical Hamiltonian flow vanishes for a smooth Hamiltonian.
Check the canonical Poisson bracket for a simultaneous coordinate scaling and inverse momentum scaling.
Derive energy and momentum of a free relativistic particle from its action or dispersion relation.
Derive the scalar field equation from the quadratic Klein–Gordon Lagrangian.
Compute the infinitesimal phase variation of a complex scalar and identify its conserved charge density up to normalization.
Derive an energy flux for the one-dimensional wave equation by multiplying by the time derivative.
Find the drive frequency that maximizes displacement amplitude for a linearly damped oscillator when a nonzero maximum exists.
Show that a gradient added to the electromagnetic potential leaves the field tensor invariant.
Explain why Gauss’s law constrains the initial data of Maxwell theory rather than supplying a time evolution equation.
Show that vacuum plane waves are transverse and derive the frequency–wavenumber relation.
Find the energy density and direction of energy transport for a transverse vacuum plane wave.
Derive charge conservation by taking the divergence of the Ampère–Maxwell equation.`,
`Check the determinant and metric invariance of a boost matrix in 1+1 dimensions.
Write the stress tensor of dust in its local rest frame and explain the meaning of its off-diagonal components after a boost.
Use the tensor transformation rule to obtain the Euclidean metric in plane polar coordinates.
Check that constant-speed straight-line motion is an affinely parameterized geodesic in Cartesian coordinates.
Compute the scalar curvature of a two-sphere of radius R from its constant sectional curvature.
Prove that antisymmetry in the Killing equation cancels contraction with two copies of a geodesic tangent.
Show how the slow-speed geodesic equation reduces to acceleration in a weak Newtonian potential.
Identify the mass parameter from the leading asymptotic time-time component of the Schwarzschild metric.
Check the Newtonian limit of the angular frequency of a Schwarzschild circular orbit measured in asymptotic time.
Use radial null curves to explain which coordinate singularity the ingoing Eddington–Finkelstein chart removes.
Find the extremal Kerr spin bound from the condition for real horizon radii.
Calculate how Schwarzschild Hawking temperature and Bekenstein–Hawking entropy scale with mass.
Use the Friedmann and continuity equations to obtain the time dependence of density for pressureless matter in a flat universe.
Recover the Schwarzschild horizon and the extremal charge condition from the Reissner–Nordström metric function.`,
`Derive the dispersion relation of a free scalar mode and state the on-shell condition in your metric convention.
Use a single harmonic mode to verify the canonical commutator of coordinate and momentum.
Locate both poles of the scalar propagator and explain the role of the Feynman prescription.
Derive the algebraic projector onto positive-energy eigenstates of the free Dirac Hamiltonian.
Count the full Wick pairings of six Gaussian fields.
Expand the time-ordering operation on two operators and check its equal-commutator limit.
Evaluate a one-dimensional Gaussian integral with a source and derive its connected two-point moment.
For a scalar cubic interaction, draw the distinct tree-level exchange channels for identical two-to-two scattering.
Find the kinematic threshold for a two-body decay and explain what happens to the available phase space at threshold.
Use the free Dirac equations for on-shell elastic fermions to show conservation of the vector current.
Show why a longitudinal propagator term drops out between conserved currents.
Construct an orthonormal transverse polarization basis for a photon along z and form its spatial projector.
Derive s+t+u for elastic scattering of four particles of equal mass.
Explain how replacing a photon polarization by its momentum tests gauge invariance for the complete tree amplitude.`,
`Derive the canonical probability ratio between two levels with energy difference ε.
Count the microstates of N distinguishable two-level systems with exactly k excited.
Derive the rms speed for a Maxwellian gas from equipartition.
Take the dilute limit of Bose–Einstein and Fermi–Dirac occupations.
Find the partition function of a two-spin Ising bond at zero field.
Extract the exponential correlation length from a ratio of transfer-matrix eigenvalues.
Verify detailed balance for a two-state Metropolis transition with unequal energies.
Expand the zero-field mean-field Ising equation near the critical temperature and identify the leading nonlinear term.
Find the stationary points of a quartic Landau free energy at zero field and classify their stability.
Complete the square in a one-dimensional Gaussian partition function with a linear source.
Sum over one intermediate spin in a chain with zero field to obtain the effective coupling of its neighbors.
Find the engineering dimension of a scalar with a canonical gradient term in d spatial dimensions.
Explain why a finite spin-system partition function at real positive temperature remains smooth even near a thermodynamic critical point.
Use a finite-size scaling ansatz to state how a pseudocritical temperature shift depends on linear size.`,
`Determine superficial UV divergence of a scalar loop integral with two propagators in four dimensions.
Subtract the value of a logarithmically divergent toy integral at a second mass and inspect its improved large-momentum behavior.
Use the one-parameter identity for two denominators and recover the result when they are equal.
Solve the one-loop running equation dg/d ln μ = −b g³ for constant positive b.
Verify the SU(2) generator commutator explicitly using Pauli matrices.
Compute the non-Abelian field-strength contribution from two constant noncommuting gauge potentials.
Show why covariant gauge fixing makes the free gauge-field kinetic operator invertible away from zero momentum.
Show cancellation of adjacent gauge transformations in a closed Wilson loop.
Expand 1/(M²−s) through the first correction in s/M² and identify the leading contact coefficient.
Show how an infinitesimal local field redefinition produces a term proportional to the leading equations of motion plus a boundary term.
Bound the geometric-series truncation error for a toy EFT expansion at a fixed positive ratio below one.
Explain how matching a low-energy four-point amplitude fixes a Wilson coefficient at tree level.
Use dimensional analysis to find the mass dimension of the Einstein–Hilbert prefactor in four dimensions with natural units.
Distinguish polynomial momentum dependence from a logarithmic threshold term in an effective amplitude.`,
`Write the scalar mode equation in cosmic time on a spatially flat FLRW metric and identify the friction term.
Derive the relation between conformal and cosmic time for a given scale factor.
Find the leading WKB amplitude scaling for an oscillator with slowly varying positive frequency.
Match the coordinate and velocity of a classical oscillator across an instantaneous frequency jump.
Derive the difference-of-squares condition for a single-mode Bogoliubov transformation from the canonical commutator.
Derive the proper acceleration of a worldline of constant Rindler position.
Use thermal detailed balance to obtain the excitation-to-de-excitation ratio of a detector with energy gap E.
Show how a logarithmic tortoise coordinate produces exponential separation of outgoing characteristics near a nonextremal horizon.
Relate the squared Bogoliubov coefficient ratio of a thermal spectrum to the Hawking temperature.
Verify the Schwarzschild first law from its entropy and temperature as functions of mass.
Integrate the idealized mass-loss law dM/dt proportional to −1/M² and find the lifetime scaling.
Explain which terms cancel when taking a difference of vacuum energies with the same high-frequency spectrum.
Check that the composition of two single-mode Bogoliubov transformations preserves the canonical identity.
Identify two independent checks on a slowly evolving, semiclassical black-hole evaporation approximation.`,
`Derive the extremal relation between mass and charge in Reissner–Nordström units with G = c = 1.
Determine the radial scaling of a tidal-curvature component and an electric field in a static charged exterior far from the source.
Compute the mass dimensions of F² and a curvature tensor times two field strengths in four dimensions.
Use index symmetries to determine what changes when a pair of field-strength indices is exchanged in a curvature coupling.
Calculate the trace of the classical Maxwell stress tensor in four spacetime dimensions.
For the unperturbed extremal horizon, show why a first-order shift of radius does not enter the horizon equation linearly by itself.
Explain why a mass shift quoted at fixed charge need not agree numerically with one quoted at fixed potential.
Use the exact charged horizon radii to determine how their separation scales near extremality.
Show how setting the horizon radius instead of the charge as the computational scale changes the dimensionless inputs to a benchmark.
Determine how a residual should scale when substituting a first-order approximate root into the original equation.
Write the area-law entropy of a spherical horizon and derive its first variation with radius.
Determine the rank of a two-parameter linearized inverse problem when both measured observables depend on the same linear combination.
Propagate two independent coefficient uncertainties through a linear combination and state the change for correlated coefficients.
Write an explicit criterion for agreement between analytic and numerical values when both truncation and solver errors are present.`,
  ],
  particle: [
`Group the Standard Model fermions by gauge charge and state which observed matter particles are composite.
Use a two-dimensional basis change to show explicitly why a covector transforms with the inverse matrix.
Compute the invariant center-of-mass energy of two photons of equal energy colliding head-on.
Calculate the commutator of two Pauli matrices and explain how a spinor transforms after a 2π rotation.
Count propagating polarizations of a free massless vector field and compare with a massive spin-one field.
Show the sign of the gauge-potential transformation required when a complex scalar picks up a local phase.
Expand a quartic scalar potential about a symmetry-breaking minimum and identify its curvature there.
Find the daughter energy for decay at rest into two particles of equal mass.
Identify the s-, t-, and u-channel momentum transfers for identical scalar scattering.
Check invariance of a sum of transition probabilities under a unitary rotation of the final-state basis.
Compute the trace of a product of two fundamental SU(3) generators for one diagonal example.
Show that the left- and right-chiral projectors are complementary and idempotent.
For a negative one-loop beta function, determine whether the coupling increases or decreases at high scale.
Expand a massive propagator at small momentum transfer and give a condition for the expansion to converge.`,
  ],
  mathematics: [
`Give truth assignments under which an implication is true and its converse is false.
Negate the claim that there exists an integer greater than every real number.
Give finite sets illustrating why A minus B and B minus A need not agree.
Prove directly that the sum of two even integers is even.
Write the contrapositive of the claim that an integer divisible by 4 is even.
Prove by contradiction that no greatest positive integer exists.
Prove by induction that the sum of the first n positive integers is n(n+1)/2.
Explain why a proof of prime factorization by strong induction needs both factors smaller than their product.
For f(x)=3x−2 on the reals, find an inverse and verify both compositions.
Determine whether the relation of having equal absolute value is an equivalence relation on the integers.
Find gcd(84,30) by the Euclidean algorithm.
Find two incomparable elements in divisibility order on the divisors of 30.
Give a bijection from the nonnegative integers to the integers.
Find and repair the missing hypothesis in “If x² = y² then x = y.”`,
`Count three-digit strings over decimal digits whose first digit is nonzero.
Count the distinct arrangements of the letters of LEVEL.
Use complementary subsets to prove symmetry of binomial coefficients.
Prove that among any 13 people two share a birth month.
Count integers from 1 to 100 divisible by 2 or 5.
Write a recurrence for the number of ways to climb n steps in steps of size 1 or 2.
Find the coefficient of x³ in (1+x+x²)².
Decide whether 3,3,1,0 can be the degree sequence of a simple graph and justify.
For a four-cycle, count the distinct simple paths between opposite vertices.
Find the number of edges in a forest of 12 vertices with three connected components.
Decide whether a five-cycle has an Euler circuit and whether it is bipartite.
Show that a perfect matching requires every subset of left vertices to have at least as many neighbors as vertices.
Draw a two-state machine that accepts binary strings with an even number of ones.
Count lattice paths from (0,0) to (3,2) and classify them by their first step.`,
`Count the outcomes in two fair die rolls whose sum is 7.
Given at least one head in two fair tosses, find the probability of two heads.
Find the posterior probability of a biased coin after a single head given equal priors for a fair coin and a double-headed coin.
Normalize a PMF proportional to k on k = 1, 2, 3.
Find the mean and variance of a Bernoulli trial with success probability p.
Find the probability of zero arrivals in a Poisson model with mean 2.
Compute the probability of a uniform random point on [0,4] falling between 1 and 3.
Find the distribution of 2X+1 when X is uniform on [0,1].
Given joint density 1 on the unit square, find each marginal and check independence.
Find the covariance of X and X+Z when X and Z are independent with finite variance.
Find the distribution of the sum of two independent Bernoulli trials with success probabilities 1/3 and 1/2.
Use Markov’s inequality to bound the probability a nonnegative variable of mean 3 is at least 12.
State the normal approximation’s mean and variance for the sum of 100 independent fair Bernoulli trials.
Use total expectation to find the mean of a two-component mixture with weights 1/4 and 3/4 and component means 1 and 5.`,
  ],
};
