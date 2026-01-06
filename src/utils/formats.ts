const secureUrl = (url: string | undefined): string => {
    if (!url) return '';
    // 如果已经是 https 就直接返回
    if (url.startsWith('https://')) return url;
    // 将 http 转为 https
    return url.replace('http://', 'https://');
  };

export { secureUrl };