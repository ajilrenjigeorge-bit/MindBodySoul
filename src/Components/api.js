export const saveTimeSpent = async (timeSpent, userId) => {
  try {
    const response = await fetch('/api/saveTimeSpent', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        timeSpent,
        userId,
      }),
    });

    // Log the raw response excluding circular references
    console.log('Raw response:', JSON.stringify(response, getCircularReplacer()));

    if (!response.ok) {
      throw new Error('Failed to save time spent');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

// Utility function to handle circular references
const getCircularReplacer = () => {
  const seen = new WeakSet();
  return (key, value) => {
    if (typeof value === 'object' && value !== null) {
      if (seen.has(value)) {
        return '[Circular]';
      }
      seen.add(value);
    }
    return value;
  };
};