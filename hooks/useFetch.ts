import { useReducer } from "react";
import axios from "axios";

export type ProductItem = {
    id: number;
    title: string;
    price: number;
    rating: number;
    brand: string;
    description: string;
    images: string[];
}

type State = {
    data: ProductItem[] | ProductItem | null;
    isLoading: boolean;
    error: string | null;
}

type Action =
    | { type: 'FETCH_START' }
    | { type: 'FETCH_SUCCESS'; payload: ProductItem[] | ProductItem}
    | { type: 'FETCH_ERROR'; payload: string };

const initialState: State = {
    data: [],
    isLoading: false,
    error: null,
}

const parseError = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
        return error.response?.data?.message || error.message;
    }
    if (error instanceof Error) {
        return error.message;
    }
    return 'Произошла неожиданная ошибка';
}

const fetchReducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'FETCH_START':
            return {
                ...state,
                isLoading: true,
                error: null,
            }
        case 'FETCH_SUCCESS':
            return {
                ...state,
                isLoading: false,
                data: action.payload,
                error: null,
            }
        case 'FETCH_ERROR':
            return {
                ...state,
                isLoading: false,
                data: null,
                error: action.payload,
            }
        default:
            return state;
    }
}

const useFetch = () => {
    const [state, dispatch] = useReducer(fetchReducer, initialState);

    const getData = async ({id = '', query = ''}) => {
        dispatch({ type: 'FETCH_START' });

        try {
            let url = 'https://dummyjson.com/products'
            if(id) {url = url + '/' + id}
            if(query) {url = url + '?' + query}

            const response = await axios.get(url);

            if(id){
                // для одного товара
                dispatch({ type: 'FETCH_SUCCESS', payload: response.data });
            } else {
                // для списка товара
                const products = response.data?.products || [];
                dispatch({ type: 'FETCH_SUCCESS', payload: products})
            }

        } catch (error) {
            dispatch({ type: 'FETCH_ERROR', payload: parseError(error) });
        }
    }

    return {
        ...state,
        getData
    }
}

export default useFetch;