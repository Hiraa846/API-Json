import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../redux/slices/productSlice";

function Products() {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="text-center">

          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-indigo-600"></div>

          <p className="font-medium text-gray-600">
            Loading Products...
          </p>

        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-6">
        <div className="rounded-2xl bg-white p-8 text-center shadow-md">

          <h2 className="text-2xl font-bold text-red-500">
            Something went wrong
          </h2>

          <p className="mt-2 text-gray-500">
            {error}
          </p>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 flex items-center justify-between">

          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              Products
            </h1>

            <p className="mt-2 text-gray-500">
              Explore products fetched from the API
            </p>
          </div>

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
            {products.length} Products
          </span>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {product.thumbnail && (
                <div className="h-52 overflow-hidden bg-gray-100">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              )}

              <div className="p-5">

                <div className="mb-3 flex items-center justify-between">

                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-600">
                    Product #{product.id}
                  </span>

                  {product.category && (
                    <span className="text-xs font-medium capitalize text-gray-400">
                      {product.category}
                    </span>
                  )}

                </div>

                <h2 className="line-clamp-1 text-lg font-bold text-gray-900">
                  {product.title}
                </h2>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
                  {product.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">

                  <div>
                    <p className="text-xs text-gray-400">
                      Price
                    </p>

                    <p className="text-xl font-bold text-indigo-600">
                      ${product.price}
                    </p>
                  </div>

                  {product.rating && (
                    <div className="rounded-lg bg-yellow-50 px-3 py-2">
                      <p className="text-sm font-semibold text-yellow-600">
                        ★ {product.rating}
                      </p>
                    </div>
                  )}

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Products;