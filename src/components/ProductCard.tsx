import type { Product } from "../types/product";
import addToCartImg from "/assets/images/icon-add-to-cart.svg"
import { useCart } from "../context/CartContext";
type ProductCardProps = {
    product: Product;
};
/* const context = useContext(CartContext); */

function ProductCard({product} : ProductCardProps ){

    const {
            id,
            category,
            name,
            price,
            image: { mobile, tablet, desktop },
     } = product ;


       const { cart, addToCart, increaseQty, decreaseQty } = useCart();    /* here we destructure cart , setCart which */
       /*နိပ်လိုက်တဲ့ id စစ်ပြီး qty ရှိလားမရှိလား စစ်ပြီး undfeined ရှိရင် သုညပေးမယ်။*/ 

   
    //    function increaseQty() {
                    
       const cartItem = cart.find((item) => item.id === product.id);
       const itemQty = cartItem?.quantity ?? 0;

    //  function reduceQty() {
    //             if(itemQty > 1) {               
    //                     setCart((prev)=>prev.map((item)=>item.id === id ? {...item,quantity : item.quantity - 1} : item))
    //             }else{
    //                  setCart((prev) =>
    //                         prev.filter((item) => item.id !== id)
    //                     ); 
    //             }
    // }

    return(
   
        <div className="" >
            <div >
                <picture className=" rounded-xl">
                    <source media="(min-width: 1024px)" srcSet={desktop} />
                    <source media="(min-width: 768px)" srcSet={tablet} />
                    <source media="(min-width: 480px)" srcSet={mobile} />
                    <img 
                        src={mobile}
                        alt={name}
                        
                        className={`w-full h-auto rounded-xl ${cartItem ? "border-3 border-[hsl(14,86%,42%)]" : ""}`}
                    />
                </picture>

                {
/* *****************************************************Add to Cart**************************************************** */

                    cartItem ?  
                    

                                <div className="relative bg-[hsl(14,86%,42%)]  left-1/2 -translate-x-1/2 
                                                -translate-y-1/2 w-50 h-14 border-2 border-[hsl(7,20%,60%)] 
                                                rounded-4xl flex justify-center items-center ">

                                    <div className="hover:cursor-pointer  w-45 flex justify-between items-center text-[hsl(20,50%,98%)]">
                                        <button onClick={()=>decreaseQty(id)} aria-label={`Decrease quantity of ${name}`} className="hover:cursor-pointer w-8 h-8 rounded-2xl border-2 border-[hsl(20,50%,98%)] 
                                                        flex items-center justify-center  text-4xl pb-1"> - </button>
                                        <span className="font-bold  text-xl">{itemQty}</span>
                                    <button onClick={()=>increaseQty(id)} aria-label={`Increase quantity of ${name}`} className="hover:cursor-pointer  w-8 h-8 rounded-2xl border-2 border-[hsl(20,50%,98%)] 
                                                        flex items-center justify-center  text-4xl"> + </button>

                                    </div>
                                    
                                </div> 
                
                            :  
   
/* *******************************************************button**************************************************** */

                                <button  onClick={()=>addToCart(product)} className="hover:cursor-pointer 
                                                hover:border-[hsl(14,86%,42%)] 
                                                hover:text-[hsl(14,86%,42%)] relative left-1/2 -translate-x-1/2 
                                                -translate-y-1/2 w-50 h-14 border-2 border-[hsl(7,20%,60%)] 
                                                bg-[hsl(20,50%,98%)] flex justify-center items-center gap-3 
                                                rounded-4xl ">
                                        <img className="w-8 " src={addToCartImg} alt="Add to Cart" />
                                        <p className="font-bold">Add to Cart</p>
                                </button>
                }

            </div>
            <div>
                    <label className="text-[hsl(7,20%,60%)] text-lg">{category}</label>
                    <h3 className="text-[hsl(12,20%,44%)] mt-1 mb-1 font-bold text-lg">{name}</h3>
                    <p className="text-[#BC6A4C] text-xl font-bold">${price.toFixed(2)}</p>
            </div>
        </div>
        

 )


}
export default ProductCard;

						