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

    const onCancel = () => {
        navigate('/')
        setIsEditMode(false)
        setInitialData({})

    }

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
    const [initialData, setInitialData] = useState({})
    const [isEditMode, setIsEditMode] = useState(null)
    const onEdit = (id) => {
        setIsEditMode(true)
        console.log(id);
        const editproduct = products.find(pro => pro.id === id);
        setInitialData(editproduct)
        console.log(editproduct);

        navigate('/add')
    }

    const onSubmit = async (e) => {
        
        if (isEditMode) {
            console.log('edit mode bro');


            const form = e.target;
            const formData = new FormData(form)

            const updatedFields = {
                title: formData.get('title'),
                price: Number(formData.get('price')),
                category: formData.get('category'),
                thumbnail: formData.get('thumbnail'),
                description: formData.get('description'),
            }

            console.log(updatedFields);

            try {
                const response = await axios.put(
                    `https://dummyjson.com/products/${initialData.id}`,
                    updatedFields
                );
                console.log(response.data);

                setProducts((prevProducts) => prevProducts.map((product)=> 
                    product.id === initialData.id ? {...product , ...updatedFields} : product ))
                setIsEditMode(false)
                setInitialData({})
                navigate('/')
            } catch (error) {
                 console.error('failed to update' , error);
                 
            }





        } else {
            console.log('just chill and ad');
            const form = e.target;
            const formData = new FormData(form)

            const updatedFields = {
                title: formData.get('title'),
                price: Number(formData.get('price')),
                category: formData.get('category'),
                thumbnail: formData.get('thumbnail'),
                description: formData.get('description'),
            }

            

            try {
                const response = await axios.post('https://dummyjson.com/products/add', updatedFields);
                console.log('Add to api,', response.data);
                setProducts((prevProducts)=> [response.data , ...prevProducts]);
                setInitialData({})
                navigate('/')
                
            } catch (error) {
                
            }

        }
    }

    const [searchTerm  , setSearchTerm] = useState('')
    const [filterProducts , setFilterProducts] = useState({})
    const [filterActive , setFilterActive] = useState(null)
    

    const filteredArr = products.filter((product)=> product.title.toLowerCase().includes(searchTerm.toLocaleLowerCase()) );

    const onSearchChange = (e)=>{
      
           setSearchTerm(e)
           const query = e.toLowerCase()
           console.log(query);
           
          const productsSearch =  products.filter((product)=> product.title.toLowerCase().includes(searchTerm) )
           setFilterActive(true)

           setProducts(productsSearch)
        
        // setFilterProducts(productsSearch)
    }

    const value = { setSearchTerm, products,filterProducts, isLoading, searchTerm ,onSearchChange, onViewDetails, detailedProduct, onDelete, onCancel, isEditMode, onEdit, initialData, onSubmit, filteredArr }
    return <>
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    </>
}

export const usePorduct = () => {
    return useContext(ProductContext)
}