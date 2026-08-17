import { useContext, useEffect, useState } from "react"
import axios from "axios";
import { ProductContext } from "./ProductContext";
import { Navigate, useNavigate } from "react-router-dom";


export const ProductProvider = ({ children }) => {

    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [isLoading, setLoading] = useState(null)

    useEffect(() => {
        axios.get('https://dummyjson.com/products')
            .then((response) => {
                console.log(response);
                setProducts(response.data.products)

            }).catch((err) => {
                console.error("the erro in api,", err);

            })

    }, [])

    const [detailedProduct, setDetailedProduct] = useState(null);

    const onViewDetails = (id) => {
        navigate(`/product/${id}`)
        const SingleProduct = products.find((item) => item.id === Number(id));
        setDetailedProduct(SingleProduct)
    }

    const onDelete = async (id) => {
   console.log('hrllo by ondelte');
   
        try {
            const response = await axios.delete(`https://dummyjson.com/products/${Number(id)}`);
           

            
            console.log('Delete from API:', response);

            setProducts((prevProducts) =>
                prevProducts.filter((product) => product.id !== Number(id))
            );
            setDetailedProduct(null)
            navigate('/')

            return true

        } catch (err) {
            // setError(err.message || 'Something went wrong while deleting');
           console.log(err);
           
        } finally {
            // setLoading(false);
           console.log('hello');
           
        }
    }

    const value = { products, isLoading, onViewDetails, detailedProduct, onDelete }
    return <>
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    </>
}

export const usePorduct = () => {
    return useContext(ProductContext)
}