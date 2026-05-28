function spareseDecomposition(A) {
    const n = A.length;
    const result = new Array(n).fill(0);
    for (let i = 0; i < n; i++) {
        if (A[i] !== 0) {
            result[i] = A[i];
        }
    }
    return result;                
}       

console.log(spareseDecomposition([1, 0, 0, 2, 0, 3])); // Should return [1, 0, 0, 2, 0, 3]