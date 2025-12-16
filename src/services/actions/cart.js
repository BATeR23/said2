import { getItemsRequest } from '../fakeApi';
import { getRecommendedItemsRequest } from '../fakeApi';
import { applyPromoCodeRequest } from '../fakeApi';

// Экшены для товаров
export const GET_ITEMS_REQUEST = 'GET_ITEMS_REQUEST';
export const GET_ITEMS_SUCCESS = 'GET_ITEMS_SUCCESS';
export const GET_ITEMS_FAILED = 'GET_ITEMS_FAILED';

// Экшены для рекомендуемых товаров
export const GET_RECOMMENDED_ITEMS_REQUEST = 'GET_RECOMMENDED_ITEMS_REQUEST';
export const GET_RECOMMENDED_ITEMS_SUCCESS = 'GET_RECOMMENDED_ITEMS_SUCCESS';
export const GET_RECOMMENDED_ITEMS_FAILED = 'GET_RECOMMENDED_ITEMS_FAILED';

// Экшены для промокодов
export const APPLY_PROMO_REQUEST = 'APPLY_PROMO_REQUEST';
export const APPLY_PROMO_SUCCESS = 'APPLY_PROMO_SUCCESS';
export const APPLY_PROMO_FAILED = 'APPLY_PROMO_FAILED';


export const TAB_SWITCH = 'TAB_SWITCH';
export const INCREASE_ITEM = 'INCREASE_ITEM';
export const DECREASE_ITEM = 'DECREASE_ITEM';
export const DELETE_ITEM = 'DELETE_ITEM';
export const CANCEL_PROMO = 'CANCEL_PROMO';


export function getItems() {
    return function (dispatch) {
        dispatch({
            type: GET_ITEMS_REQUEST
        });

        getItemsRequest().then(res => {
            if (res && res.success) {
                dispatch({
                    type: GET_ITEMS_SUCCESS,
                    items: res.data
                });
            } else {
                dispatch({
                    type: GET_ITEMS_FAILED
                });
            }
        }).catch(() => {
            dispatch({
                type: GET_ITEMS_FAILED
            });
        });
    };
}


export function getRecommendedItems() {
    return function (dispatch) {
        dispatch({
            type: GET_RECOMMENDED_ITEMS_REQUEST
        });

        getRecommendedItemsRequest().then(res => {
            if (res && res.success) {
                dispatch({
                    type: GET_RECOMMENDED_ITEMS_SUCCESS,
                    items: res.data
                });
            } else {
                dispatch({
                    type: GET_RECOMMENDED_ITEMS_FAILED
                });
            }
        }).catch(() => {
            dispatch({
                type: GET_RECOMMENDED_ITEMS_FAILED
            });
        });
    };
}


export function applyPromo(code) {
    return function (dispatch) {
        dispatch({
            type: APPLY_PROMO_REQUEST
        });

        applyPromoCodeRequest(code).then(res => {
            if (res && res.success) {
                dispatch({
                    type: APPLY_PROMO_SUCCESS,
                    value: { discount: res.discount, code }
                });
            } else {
                dispatch({
                    type: APPLY_PROMO_FAILED
                });
            }
        }).catch(() => {
            dispatch({
                type: APPLY_PROMO_FAILED
            });
        });
    };
}


export function switchTab() {
    return {
        type: TAB_SWITCH
    };
}

export function increaseItem(id) {
    return {
        type: INCREASE_ITEM,
        id
    };
}

export function decreaseItem(id) {
    return {
        type: DECREASE_ITEM,
        id
    };
}

export function deleteItem(id) {
    return {
        type: DELETE_ITEM,
        id
    };
}

export function cancelPromo() {
    return {
        type: CANCEL_PROMO
    };
}
