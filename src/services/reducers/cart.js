import {
    DELETE_ITEM,
    CANCEL_PROMO,
    DECREASE_ITEM,
    INCREASE_ITEM,
    TAB_SWITCH,
    GET_ITEMS_REQUEST,
    GET_ITEMS_SUCCESS,
    GET_ITEMS_FAILED,
    GET_RECOMMENDED_ITEMS_REQUEST,
    GET_RECOMMENDED_ITEMS_SUCCESS,
    GET_RECOMMENDED_ITEMS_FAILED,
    APPLY_PROMO_FAILED,
    APPLY_PROMO_REQUEST,
    APPLY_PROMO_SUCCESS
} from '../actions/cart';

const initialState = {
    items: [],
    recommendedItems: [],

    itemsRequest: false,
    itemsFailed: false,

    recommendedItemsRequest: false,
    recommendedItemsFailed: false,

    promoCode: '',
    promoDiscount: null,

    promoRequest: false,
    promoFailed: false,

    currentTab: 'items'
};

export const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case TAB_SWITCH: {
            return {
                ...state,
                currentTab: state.currentTab === 'items' ? 'postponed' : 'items'
            };
        }
        case INCREASE_ITEM: {
            return {
                ...state,
                items: [...state.items].map(item =>
                    item.id === action.id ? { ...item, qty: ++item.qty } : item
                )
            };
        }
        case DECREASE_ITEM: {
            return {
                ...state,
                items: [...state.items].map(item =>
                    item.id === action.id ? { ...item, qty: --item.qty } : item
                )
            };
        }
        case DELETE_ITEM: {
            return { ...state, items: [...state.items].filter(item => item.id !== action.id) };
        }
        case CANCEL_PROMO: {
            return {
                ...state,
                promoCode: '',
                promoDiscount: null
            };
        }
        case GET_ITEMS_REQUEST: {
            return {
                ...state,
                itemsRequest: true,
                itemsFailed: false
            };
        }
        case GET_ITEMS_SUCCESS: {
            return {
                ...state,
                items: action.items,
                itemsRequest: false,
                itemsFailed: false
            };
        }
        case GET_ITEMS_FAILED: {
            return {
                ...state,
                itemsRequest: false,
                itemsFailed: true
            };
        }
        case GET_RECOMMENDED_ITEMS_REQUEST: {
            return {
                ...state,
                recommendedItemsRequest: true,
                recommendedItemsFailed: false
            };
        }
        case GET_RECOMMENDED_ITEMS_SUCCESS: {
            return {
                ...state,
                recommendedItems: action.items,
                recommendedItemsRequest: false,
                recommendedItemsFailed: false
            };
        }
        case GET_RECOMMENDED_ITEMS_FAILED: {
            return {
                ...state,
                recommendedItemsRequest: false,
                recommendedItemsFailed: true
            };
        }
        case APPLY_PROMO_REQUEST: {
            return {
                ...state,
                promoRequest: true,
                promoFailed: false
            };
        }
        case APPLY_PROMO_SUCCESS: {
            return {
                ...state,
                promoCode: action.value.code,
                promoDiscount: action.value.discount,
                promoRequest: false,
                promoFailed: false
            };
        }
        case APPLY_PROMO_FAILED: {
            return {
                ...state,
                promoCode: '',
                promoDiscount: null,
                promoRequest: false,
                promoFailed: true
            };
        }
        default: {
            return state;
        }
    }
};
