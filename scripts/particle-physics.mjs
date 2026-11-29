export const flournoyMemorial = 'https://physics.mines.edu/project/flournoy-alex/';
export const particleArchive = 'https://inside.mines.edu/fs_home/aflourno/Particle/423.shtml';
export const particlePhysics = {
  title: 'Particle Physics',
  diagnostic: [
    'For a two-body decay of a particle at rest, use four-momentum conservation to find the daughter energies in terms of the three masses. Identify the threshold.',
    'Show why the mass term of a free complex scalar is unchanged by a global phase. Explain what changes when the phase depends on position.',
  ],
  weeks: [
    ['Standard Model overview', 'January 11', 'Classify the matter fields and force carriers by spin and charge. Explain the difference between a quark and an observed hadron.', 'Build a table of quark charges and use it to check the charges of several simple valence-quark states.'],
    ['Groups, representations and duals', 'January 13 and 18', 'Show how a dual vector transforms so its pairing with a vector is invariant.', 'Verify the pairing numerically before and after two nonorthogonal basis changes.'],
    ['Relativistic kinematics', 'January 20–27', 'Derive invariance of the four-momentum norm and use it to find a center-of-mass energy.', 'Compare boosts along one axis across a range of speeds and monitor norm error.'],
    ['Lie algebras and spinors', 'February 1, 8 and 10', 'Compute the commutators of the Pauli generators and contrast vector and spinor rotations.', 'Plot a three-vector and normalized spinor after rotations through one and two full turns.'],
    ['Actions and free fields', 'February 15, 17 and 24', 'Vary a free scalar action and compare the degrees of freedom of scalar, spinor, and vector fields.', 'Numerically verify the relativistic energy-momentum relation for sampled free modes.'],
    ['Abelian gauge invariance and QCD', 'March 1 and 3', 'Show how a gauge connection makes the derivative of a charged field transform covariantly. Explain the role of color in QCD.', 'Apply a smooth phase change to a one-dimensional toy field and compare the original and transformed covariant derivatives.'],
    ['Electroweak symmetry and the Higgs mechanism', 'March 8, 10 and 15', 'Expand a symmetry-breaking scalar potential about a minimum and distinguish radial and angular fluctuations.', 'Plot the potential and use a small-displacement fit to estimate the radial curvature.'],
    ['Decay and scattering kinematics', 'March 29', 'Derive the daughter three-momentum for a two-body decay and identify its threshold behavior.', 'Sweep the parent mass across threshold and visualize allowed daughter momenta.'],
    ['Feynman diagrams and perturbation theory', 'March 31 and April 5', 'Draw tree-level contributions to elastic scattering in a scalar cubic toy theory. Identify the exchanged four-momentum in each channel.', 'Evaluate the contributions at fixed center-of-mass energy and compare angle dependence away from propagator poles.'],
    ['Spin sums', 'April 7', 'Explain the distinction between summing unobserved final spin and averaging unpolarized initial spin. Derive the completeness relation for a two-state spin basis.', 'Verify that a spin-summed probability is invariant under a change of final-state spin basis.'],
    ['Quarks, gluons and color factors', 'April 12 and 14', 'Derive the trace normalization and quadratic Casimir for the fundamental SU(3) generators in the standard normalization.', 'Verify the Casimir with explicit matrices and compare it with the SU(2) result.'],
    ['Weak interactions', 'April 19 and 26', 'Use a left-chiral projector to explain the difference between chiral and helicity eigenstates for massive fermions.', 'Compare left-chiral fractions of helicity states at low and high momentum.'],
    ['Renormalization and running', 'April 28', 'Solve the leading running-coupling equation for a negative beta-function coefficient and state its regime of validity.', 'Plot one-loop running over a range where the coupling stays perturbative. Compare with the result of keeping the coupling fixed.'],
    ['Effective theories and synthesis', 'April 28 review', 'Expand a massive propagator at small momentum transfer and identify the first correction to a contact interaction.', 'Benchmark the truncated expansion at several momenta and report where the relative error exceeds a stated tolerance.'],
  ].map(([title, source, hand, code]) => ({title, source, hand, code})),
};
