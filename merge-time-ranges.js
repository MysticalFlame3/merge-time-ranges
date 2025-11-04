const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) {
    return [];
  }

  const sorted = ranges.slice().sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = [...sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];
    const [_, currentEnd] = current;

    if (nextStart <= currentEnd || (nextStart - currentEnd) <= threshold) {
      current[1] = Math.max(currentEnd, nextEnd);
    } else {
      merged.push(current);
      current = [nextStart, nextEnd];
    }
  }

  merged.push(current);

  return merged;
};

module.exports = {
  mergeTimeRanges
};
