const buildPagination = (page = 1, limit = 10) => {
  const currentPage = Number(page) >= 1 ? Number(page) : 1;
  const pageSize = Number(limit) >= 1 ? Number(limit) : 10;
  const skip = (currentPage - 1) * pageSize;

  return {
    currentPage,
    pageSize,
    skip,
  };
};

module.exports = { buildPagination };
