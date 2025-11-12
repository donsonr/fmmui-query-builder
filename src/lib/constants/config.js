// Function to generate a unique color based on group index
export const getGroupColor = (groupIndex) => {
  // Use golden angle distribution for maximum color spread
  const hue = (groupIndex * 137.508) % 360;
  // Cycle through different saturation levels
  const saturation = 60 + (groupIndex % 3) * 15; // 60%, 75%, 90%
  // Cycle through different lightness levels
  const lightness = 45 + (groupIndex % 4) * 5; // 45%, 50%, 55%, 60%
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

// Keep array for backward compatibility, but it generates colors dynamically
export const parenColors = Array.from({ length: 200 }, (_, i) => getGroupColor(i));

export const MAX_CONDITIONS = 100;
export const MAX_GROUPINGS = 200;

// Performance validation limits
export const MAX_STRING_VALUE_LENGTH = 255; // Maximum length for text field values
export const MAX_IN_CLAUSE_ITEMS = 1000; // Maximum items in IN/NOT IN clauses (prevents SQL performance issues)
export const MAX_PASTE_CONDITIONS = 50; // Maximum conditions that can be pasted at once (prevents UI freeze)
export const MAX_SQL_QUERY_LENGTH = 100000; // Maximum generated SQL query length (prevents performance issues)
export const MAX_FILTER_NAME_LENGTH = 60; // Maximum filter name length
export const MAX_GROUP_NESTING_DEPTH = 10; // Maximum nesting depth for groups (prevents recursion issues)