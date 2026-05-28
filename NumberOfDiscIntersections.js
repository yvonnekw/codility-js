function numberOfDiscIntersections(A) {
    let intersections = 0;
    const n = A.length;

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const distance = Math.abs(i - j);
            if (distance < A[i] + A[j]) {
                intersections++;
            }
        }
    }

    return intersections;
}
console.log(numberOfDiscIntersections([1, 5, 2, 1, 4, 0])); // Should return 11