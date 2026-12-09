(function (root) {
  const groups = Array.isArray(root.LOCAL_VOCAB_GROUPS) ? root.LOCAL_VOCAB_GROUPS : [];
  root.LOCAL_VOCAB_DATA = {
    customTopics: groups.map(g => g.topic).filter(Boolean),
    days: groups.flatMap(g => Array.isArray(g.days) ? g.days : [])
  };
})(typeof window !== 'undefined' ? window : globalThis);
