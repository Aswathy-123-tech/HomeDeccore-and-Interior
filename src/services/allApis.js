import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"

// register
export const registerApi = async(reqBody)=>{
    return await commonApi('POST',`${serverUrl}/register`,reqBody)
}

export const loginApi = async(reqBody)=>{
    return await commonApi('POST',`${serverUrl}/login`,reqBody)
}

export const googleLoginApi = async(reqBody)=>{
    return await commonApi('POST',`${serverUrl}/google-login`,reqBody)
}

export const uploadDesignApi = async(reqBody,reqHeader)=>{
    return await commonApi("POST",`${serverUrl}/add-design`,reqBody,reqHeader)
}

// GET designs with category & search
export const getDesignApi = async (category = "", searchKey = "", reqHeader) => {
  return await commonApi(  "GET",  `${serverUrl}/get-design?category=${category}&search=${searchKey}`,
    "",
    reqHeader
  );
};
export const bookingApi = async(reqBody,reqHeader)=>{
    return await commonApi("POST",`${serverUrl}/booking`,reqBody,reqHeader)
}
export const getbookApi = async()=>{
    return await commonApi("GET",`${serverUrl}/get-booking`)
}
export const addProductApi = async(reqBody,reqHeader)=>{
    return await commonApi("POST",`${serverUrl}/add-product`,reqBody,reqHeader)
}
export const getAProductApi = async(id)=>{
    return await commonApi("GET",`${serverUrl}/get-product/${id}`)
}

export const getProductApi = async(category,reqHeader)=>{
    return await commonApi("GET",`${serverUrl}/get-catproduct?category=${category}`,"",reqHeader)
}

export const getAllProductApi = async(reqHeader)=>{
    return await commonApi("GET",`${serverUrl}/get-allproducts`,"",reqHeader)
}
export const updateProfileuserApi = async(reqBody,reqHeader)=>{
    return await commonApi("PUT",`${serverUrl}/user-profile-update`,reqBody,reqHeader)
}
export const favoriteApi = async(id,reqBody,reqHeader)=>{
    return await commonApi("POST",`${serverUrl}/fav/${id}/save`,reqBody,reqHeader)
}
export const getFavoriteApi = async(reqHeader) => {
    return await commonApi("GET", `${serverUrl}/get-save-fav`, "", reqHeader);
}

export const removeFavoriteApi = (id,reqHeader) =>
  commonApi("DELETE", `${serverUrl}/save-fav/${id}/remove`,{},reqHeader);

export const makePaymentApi = async(reqBody,reqHeader) =>{
  return await commonApi("POST", `${serverUrl}/payment-create`,reqBody,reqHeader);
}
export const paySuccessApi = async(reqBody,reqHeader) =>{
  return await commonApi("POST", `${serverUrl}/payment-success`,reqBody,reqHeader);
}

export const updateAdProfileApi = async(reqBody,reqHeader)=>{
    return await commonApi("PUT",`${serverUrl}/adm-profile-update`,reqBody,reqHeader)
}
export const getUserApi = async(reqHeader)=>{
    return await commonApi("GET",`${serverUrl}/get-all-users`,"",reqHeader)
}
export const deleteUserApi = async (id, reqHeader) => {
  return await commonApi( "DELETE",`${serverUrl}/delete-user/${id}`,"",reqHeader
  );
};
export const deleteDesignApi = async (id, reqHeader) => {
  return await commonApi("DELETE", `${serverUrl}/delete-design/${id}`, "", reqHeader);
};
export const deleteProductApi = async (id, reqHeader) => {
  return await commonApi("DELETE", `${serverUrl}/delete-product/${id}`, "", reqHeader);
};


export const updateTestimonyStatusApi = async (id, status, reqHeader) => {
  return await commonApi(
    "PUT",
    `${serverUrl}/testimony/status/${id}`,
    { status },
    reqHeader
  );
};
export const addtestiApi = async(reqBody,reqHeader)=>{
    return await commonApi("POST",`${serverUrl}/add-testimony`,reqBody,reqHeader)
}
export const getTestiApi = async()=>{
    return await commonApi("GET",`${serverUrl}/get-testimony`)
}
export const getApprovedTestiApi = async () => {
  return await commonApi("GET", `${serverUrl}/get-approved-testi`);
};
export const adminStatsApi = async (reqHeader) => {
  return await commonApi("GET", `${serverUrl}/get-adminstats`,"",reqHeader);
};
export const getPurchasedProductsApi = async (reqHeader) => {
  return await commonApi(
    "GET",
    `${serverUrl}/get-purchased`,
    "",
    reqHeader
  );
};
