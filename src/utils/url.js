function getSafeHttpsUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) {
      return null;
    }
    return url.href;
  } catch (err) {
    return null;
  }
}

export {
  getSafeHttpsUrl,
};
