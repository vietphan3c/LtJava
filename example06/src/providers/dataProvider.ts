import axios from "axios";
import {
  DataProvider,
  GetListParams,
  GetListResult,
  GetOneParams,
  GetOneResult,
  GetManyParams,
  GetManyResult,
  CreateParams,
  CreateResult,
  UpdateParams,
  UpdateResult,
  DeleteParams,
  DeleteResult,
  DeleteManyParams,
  DeleteManyResult,
} from "react-admin";

const apiUrl = "http://localhost:8080/api";

// =====================
// HTTP Client Wrapper
// =====================
const httpClient = {
  get: async (url: string) => {
    const token = localStorage.getItem("jwt-token");
    try {
      console.debug("HTTP GET", url);
      const response = await axios.get(url, {
        headers: {
          Authorization: token ? `Bearer ${token}` : undefined,
          "Content-Type": "application/json",
        },
      });
      return { json: response.data };
    } catch (error: any) {
      console.error("HTTP GET ERROR", url, error?.response?.data);
      throw error;
    }
  },

  post: async (url: string, data: any) => {
    const token = localStorage.getItem("jwt-token");
    try {
      console.debug("HTTP POST", url, data);
      const response = await axios.post(url, data, {
        headers: {
          Authorization: token ? `Bearer ${token}` : undefined,
          "Content-Type": "application/json",
        },
      });
      return { json: response.data };
    } catch (error: any) {
      console.error("HTTP POST ERROR", url, error?.response?.data);
      throw error;
    }
  },

  put: async (url: string, data: any) => {
    const token = localStorage.getItem("jwt-token");
    try {
      console.debug("HTTP PUT", url, data);
      const response = await axios.put(url, data, {
        headers: {
          Authorization: token ? `Bearer ${token}` : undefined,
          "Content-Type": "application/json",
        },
      });
      return { json: response.data };
    } catch (error: any) {
      console.error("HTTP PUT ERROR", url, error?.response?.data);
      throw error;
    }
  },

  delete: async (url: string) => {
    const token = localStorage.getItem("jwt-token");
    try {
      console.debug("HTTP DELETE", url);
      const response = await axios.delete(url, {
        headers: {
          Authorization: token ? `Bearer ${token}` : undefined,
          "Content-Type": "application/json",
        },
      });
      return { json: response.data };
    } catch (error: any) {
      console.error("HTTP DELETE ERROR", url, error?.response?.data);
      throw error;
    }
  },
};

// =====================
// ID Mapping cho các entity trong bài học
// =====================
const idFieldMapping: Record<string, string> = {
  products: "productId",
  categories: "categoryId",
  carts: "cartId",
  cartItems: "cartItemId",
  orders: "orderId",
  orderItems: "orderItemId",
  users: "userId",
};

// =====================
// Helper function để xử lý response data
// =====================
const processResponseData = (json: any, idField: string) => {
  // Kiểm tra nếu json có content field (pagination response)
  if (json && typeof json === "object" && "content" in json) {
    const items = json.content;
    if (Array.isArray(items)) {
      return items.map((item: Record<string, unknown>) => ({
        id: item[idField],
        ...item,
      }));
    }
    return [];
  }

  // Kiểm tra nếu json là array trực tiếp
  if (Array.isArray(json)) {
    return json.map((item: Record<string, unknown>) => ({
      id: item[idField],
      ...item,
    }));
  }

  // Nếu json là single object
  if (json && typeof json === "object") {
    return [
      {
        id: json[idField],
        ...json,
      },
    ];
  }

  return [];
};

// =====================
// DataProvider Implementation
// =====================
export const dataProvider: DataProvider = {
  // --- GET LIST ---
  getList: async (
    resource: string,
    params: GetListParams,
  ): Promise<GetListResult> => {
    const { page = 1, perPage = 10 } = params.pagination ?? {};
    const { field, order = "ASC" } = params.sort ?? {};

    // ⚙️ fix sort field cho từng entity
    const idField = idFieldMapping[resource] || "id";
    const sortField = field === "id" ? idField : field;

    const filter = params.filter ?? {};

    // Xác định endpoint dựa trên resource
    // Custom for orders similar to carts
    if (resource === "orders") {
      let email: string | undefined = (params as any)?.meta?.email || localStorage.getItem("globalEmailOrder") || undefined;
      if (email) {
        try {
          const url = `${apiUrl}/public/users/${encodeURIComponent(email)}/orders/${params.id}`;
          const { json } = await httpClient.get(url);
          const idField = idFieldMapping[resource] || "id";
          return { data: { id: json[idField] ?? json.orderId ?? params.id, ...json } };
        } catch (_) {
          // fall back to admin endpoint below
        }
      }
      const urlAdmin = `${apiUrl}/admin/orders/${params.id}`;
      const { json } = await httpClient.get(urlAdmin);
      const idField = idFieldMapping[resource] || "id";
      return { data: { id: json[idField] ?? json.orderId ?? params.id, ...json } };
    }

    const isPublicResource = ["products", "categories"].includes(resource);
    const baseEndpoint = isPublicResource
      ? `${apiUrl}/public`
      : `${apiUrl}/admin`;

    let url: string;
    
    // Special handling for carts - returns all carts without pagination
    if (resource === "carts") {
      url = `${apiUrl}/admin/carts`;
      console.log("➡️ GET CARTS URL:", url);
      const { json } = await httpClient.get(url);
      const data = Array.isArray(json) ? json : [];
      const processedData = data.map((item: any) => ({
        id: item[idField],
        ...item,
      }));
      return {
        data: processedData,
        total: processedData.length,
      };
    }

    // Client-side filtering fallback for products when backend doesn't support filters
    if (resource === "products" && (filter.search || filter.categoryId)) {
      const fullUrlAll = new URL(`${baseEndpoint}/${resource}`);
      // try to request a large page; if backend ignores, it will still return the full list
      fullUrlAll.searchParams.append("pageNumber", "0");
      fullUrlAll.searchParams.append("pageSize", "10000");
      fullUrlAll.searchParams.append("sortBy", sortField || idField);
      fullUrlAll.searchParams.append("sortOrder", order);
      console.log("➡️ GET LIST (client-filter) URL:", fullUrlAll.toString());
      const { json } = await httpClient.get(fullUrlAll.toString());
      const all = processResponseData(json, idField) as any[];

      const q = String(filter.search ?? "").trim().toLowerCase();
      const catsRaw = (filter as any).categoryId;
      const catIds: number[] = Array.isArray(catsRaw)
        ? catsRaw.map((v: any) => Number(v)).filter((n: number) => !Number.isNaN(n))
        : (catsRaw !== undefined && catsRaw !== null && catsRaw !== "")
          ? [Number(catsRaw)].filter((n) => !Number.isNaN(n))
          : [];
      const filtered = all.filter((item: any) => {
        const matchSearch = q
          ? (
              String(item?.productName ?? "").toLowerCase().includes(q) ||
              String(item?.description ?? "").toLowerCase().includes(q)
            )
          : true;
        const prodCid = item?.categoryId ?? item?.category?.categoryId;
        const matchCategory = catIds.length ? catIds.includes(Number(prodCid)) : true;
        return matchSearch && matchCategory;
      });

      // Paginate client-side
      const start = (page - 1) * perPage;
      const end = start + perPage;
      const pageData = filtered.slice(start, end);
      return { data: pageData, total: filtered.length };
    }

    const query = {
      pageNumber: (page - 1).toString(),
      pageSize: perPage.toString(),
      sortBy: sortField,
      sortOrder: order,
      ...filter,
    };

    // Compatibility: some backends expect 'keyword' instead of 'search'
    if (resource === "products" && (filter as any)?.search) {
      (query as any).keyword = (filter as any).search;
    }

    // Extra compatibility for common Spring-style pagination & sorting
    // Many servers expect zero-based 'page' and 'size', and 'sort=field,ASC'
    (query as any).page = (page - 1).toString();
    (query as any).size = perPage.toString();
    if (sortField) {
      (query as any).sort = `${sortField},${order}`;
    }

    const fullUrl = new URL(`${baseEndpoint}/${resource}`);
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null) fullUrl.searchParams.append(key, value.toString());
    });

    console.log("➡️ GET LIST URL:", fullUrl.toString());
    const { json } = await httpClient.get(fullUrl.toString());

    const data = processResponseData(json, idField);
    const total = json?.totalElements ?? data.length;

    return {
      data,
      total,
    };
  },

  // --- GET ONE ---
  getOne: async (
    resource: string,
    params: GetOneParams,
  ): Promise<GetOneResult> => {
    // Custom for carts: requires user's email in meta and uses public endpoint
    if (resource === "carts") {
      let email: string | undefined = (params as any)?.meta?.email || localStorage.getItem("globalEmailCart") || undefined;
      // Fallback: resolve email by querying admin carts if not provided
      if (!email) {
        try {
          const { json } = await httpClient.get(`${apiUrl}/admin/carts`);
          const list = Array.isArray(json) ? json : [];
          const found = list.find((c: any) => (c?.cartId ?? c?.id) === params.id || String(c?.cartId ?? c?.id) === String(params.id));
          if (found?.email) email = found.email;
        } catch (_) {
          // ignore; will try admin endpoint fallback below
        }
      }
      if (email) {
        const url = `${apiUrl}/public/users/${encodeURIComponent(email)}/carts/${params.id}`;
        const { json } = await httpClient.get(url);
        const idField = idFieldMapping[resource] || "id";
        return { data: { id: json[idField], ...json } };
      }
      // Final fallback: admin endpoint by cart ID
      try {
        const adminUrl = `${apiUrl}/admin/carts/${params.id}`;
        const { json } = await httpClient.get(adminUrl);
        const idField = idFieldMapping[resource] || "id";
        return { data: { id: json[idField] ?? json.cartId ?? params.id, ...json } };
      } catch (_) {
        // Some backends don't provide /admin/carts/:id; list and find instead
        const { json } = await httpClient.get(`${apiUrl}/admin/carts`);
        const list = Array.isArray(json) ? json : [];
        const found = list.find((c: any) => (c?.cartId ?? c?.id) === params.id || String(c?.cartId ?? c?.id) === String(params.id));
        if (found) {
          const idField = idFieldMapping[resource] || "id";
          return { data: { id: found[idField] ?? found.cartId ?? params.id, ...found } };
        }
        throw new Error(`Cart not found with id ${params.id}`);
      }
    }

    const isPublicResource = ["products", "categories"].includes(resource);
    const baseEndpoint = isPublicResource
      ? `${apiUrl}/public`
      : `${apiUrl}/admin`;
    const url = `${baseEndpoint}/${resource}/${params.id}`;

    const { json } = await httpClient.get(url);
    const idField = idFieldMapping[resource] || "id";
    return { data: { id: json[idField], ...json } };
  },

  // --- GET MANY ---
  getMany: async (
    resource: string,
    params: GetManyParams,
  ): Promise<GetManyResult> => {
    const isPublicResource = ["products", "categories"].includes(resource);
    const baseEndpoint = isPublicResource
      ? `${apiUrl}/public`
      : `${apiUrl}/admin`;
    const ids = params.ids.join(",");

    const url = `${baseEndpoint}/${resource}?ids=${ids}`;
    const { json } = await httpClient.get(url);

    const idField = idFieldMapping[resource] || "id";
    const data = processResponseData(json, idField);

    return { data };
  },

  // --- CREATE ---
  create: async (
    resource: string,
    params: CreateParams,
  ): Promise<CreateResult> => {
    // Special handling for products
    if (resource === "products") {
      const categoryId: number | undefined = (params.data as any).categoryId
        ?? (params.data as any)?.category?.categoryId
        ?? (params.data as any)?.category?.id;

      // Prefer endpoint with categoryId in URL when available
      if (categoryId) {
        const url = `${apiUrl}/admin/categories/${categoryId}/products`;
        const payload = {
          ...params.data,
          // Ensure backend receives nested category if it expects it
          category: { categoryId },
        };
        const { json } = await httpClient.post(url, payload);
        const idField = idFieldMapping[resource] || "id";
        return { data: { ...json, id: json[idField] } };
      }

      // Fallback: POST /admin/products with nested category if provided
      const url = `${apiUrl}/admin/products`;
      const payload = (params.data as any)?.category
        ? params.data
        : {
            ...params.data,
            category: (params.data as any).categoryId
              ? { categoryId: (params.data as any).categoryId }
              : undefined,
          };
      const { json } = await httpClient.post(url, payload);
      const idField = idFieldMapping[resource] || "id";
      return { data: { ...json, id: json[idField] } };
    }

    // Default create for other resources
    const url = `${apiUrl}/admin/${resource}`;
    const { json } = await httpClient.post(url, params.data);
    const idField = idFieldMapping[resource] || "id";
    return { data: { ...json, id: json[idField] } };
  },

  // --- UPDATE ---
  update: async (
    resource: string,
    params: UpdateParams,
  ): Promise<UpdateResult> => {
    // Special handling for products
    if (resource === "products") {
      const url = `${apiUrl}/admin/products/${params.id}`;
      const categoryId: number | undefined = (params.data as any).categoryId
        ?? (params.data as any)?.category?.categoryId
        ?? (params.data as any)?.category?.id;

      // Ensure nested category object is included for backend
      const payload = (params.data as any)?.category
        ? params.data
        : {
          ...params.data,
          category: categoryId ? { categoryId } : undefined,
        };

      const { json } = await httpClient.put(url, payload);
      const idField = idFieldMapping[resource] || "id";
      return { data: { ...json, id: json[idField] } };
    }

    // Default update for other resources
    const url = `${apiUrl}/admin/${resource}/${params.id}`;
    const { json } = await httpClient.put(url, params.data);
    const idField = idFieldMapping[resource] || "id";
    return { data: { ...json, id: json[idField] } };
  },

  // --- DELETE ---
  delete: async (
    resource: string,
    params: DeleteParams,
  ): Promise<DeleteResult> => {
    const url = `${apiUrl}/admin/${resource}/${params.id}`;
    await httpClient.delete(url);
    return { data: params.previousData };
  },

  // --- DELETE MANY ---
  deleteMany: async (
    resource: string,
    params: DeleteManyParams,
  ): Promise<DeleteManyResult> => {
    const deletePromises = params.ids.map((id) =>
      httpClient.delete(`${apiUrl}/admin/${resource}/${id}`),
    );
    await Promise.all(deletePromises);
    return { data: params.ids };
  },

  // --- NOT IMPLEMENTED ---
  getManyReference: async () => {
    throw new Error("getManyReference not implemented.");
  },
  updateMany: async () => {
    throw new Error("updateMany not implemented.");
  },
};
