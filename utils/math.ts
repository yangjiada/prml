/**
 * Basic Linear Algebra for Polynomial Regression in the Browser
 */

// Generate synthetic data: sin(2*pi*x) + Gaussian noise
export const generateData = (N: number, noiseStd: number = 0.2) => {
  const points: { x: number; y: number; target: number }[] = [];
  for (let i = 0; i < N; i++) {
    const x = i / (N - 1 || 1);
    const target = Math.sin(2 * Math.PI * x);
    const y = target + (Math.random() * 2 - 1) * noiseStd; // Simple uniform noise approximation for demo
    points.push({ x, y, target });
  }
  return points;
};

// Gaussian elimination to solve Ax = b
function solveLinearSystem(A: number[][], b: number[]): number[] {
  const n = A.length;
  // Augment A with b
  const M = A.map((row, i) => [...row, b[i]]);

  for (let i = 0; i < n; i++) {
    // Pivot
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(M[k][i]) > Math.abs(M[maxRow][i])) {
        maxRow = k;
      }
    }
    [M[i], M[maxRow]] = [M[maxRow], M[i]];

    // Normalize pivot row
    const pivot = M[i][i];
    for (let j = i; j <= n; j++) {
      M[i][j] /= pivot;
    }

    // Eliminate other rows
    for (let k = 0; k < n; k++) {
      if (k !== i) {
        const factor = M[k][i];
        for (let j = i; j <= n; j++) {
          M[k][j] -= factor * M[i][j];
        }
      }
    }
  }

  return M.map(row => row[n]);
}

// Calculate weights w for polynomial order M with L2 regularization lambda
export const fitPolynomial = (points: { x: number; y: number }[], M: number, lnLambda: number | null) => {
  const N = points.length;
  const order = M + 1; // Number of coefficients (w0 ... wM)
  
  // Create Design Matrix Phi
  // Phi[n][j] = x_n ^ j
  const Phi: number[][] = [];
  const t: number[] = [];

  for (let n = 0; n < N; n++) {
    const row: number[] = [];
    for (let j = 0; j < order; j++) {
      row.push(Math.pow(points[n].x, j));
    }
    Phi.push(row);
    t.push(points[n].y);
  }

  // A = Phi^T * Phi + lambda * I
  const A: number[][] = Array(order).fill(0).map(() => Array(order).fill(0));
  const b: number[] = Array(order).fill(0); // Phi^T * t

  const lambda = lnLambda !== null ? Math.exp(lnLambda) : 0;

  for (let i = 0; i < order; i++) {
    for (let j = 0; j < order; j++) {
      let sum = 0;
      for (let n = 0; n < N; n++) {
        sum += Phi[n][i] * Phi[n][j];
      }
      // Add regularization to diagonal
      if (i === j) sum += lambda;
      A[i][j] = sum;
    }

    let sumB = 0;
    for (let n = 0; n < N; n++) {
      sumB += Phi[n][i] * t[n];
    }
    b[i] = sumB;
  }

  // Solve Aw = b
  try {
    const weights = solveLinearSystem(A, b);
    
    // Generate prediction function
    return (x: number) => {
      let yPred = 0;
      for (let j = 0; j < order; j++) {
        yPred += weights[j] * Math.pow(x, j);
      }
      return yPred;
    };
  } catch (e) {
    console.error("Matrix singular or unstable", e);
    return (_x: number) => 0;
  }
};

// Calculate RMS Error
export const calculateRMS = (points: { x: number; y: number }[], predictFn: (x: number) => number) => {
  let sumSqErr = 0;
  for (const p of points) {
    const err = predictFn(p.x) - p.y;
    sumSqErr += err * err;
  }
  return Math.sqrt(sumSqErr / points.length);
};

export const normalDistribution = (x: number, mu: number, sigma: number) => {
  const factor = 1 / (Math.sqrt(2 * Math.PI) * sigma);
  const exponent = -0.5 * Math.pow((x - mu) / sigma, 2);
  return factor * Math.exp(exponent);
};
