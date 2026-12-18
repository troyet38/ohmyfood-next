import MenuItem from "@/components/MenuItem/MenuItem"
import RestaurantHeader from "@/components/RestaurantHeader/RestaurantHeader"


export default function Restaurants({ restaurant }) {
   return(
    <>
        
        <div className="heroImage">
            <img className="image" src={restaurant.image} alt={restaurant.name}/>
        </div>
                    
                   
        <div className="mainWrapper">
            <div className="contentWrapper">
                <RestaurantHeader name={restaurant.name} />
            
             
        
                <div className="menu">
                    <section>
                        <h3 className="sectionTitle">ENTREES</h3>
                        {restaurant.menu.entrées.map((item,index) =>(
                            <MenuItem key={index} item={item} index={index}/>
                            
                        ))}
                    </section>
                    <section >
                        <h3 className="sectionTitle">PLATS</h3>
                        {restaurant.menu.plats.map((item,index) =>(
                            <MenuItem key={index} item={item} index={index}/>
                            
                        ))}
                    </section>
                    <section >
                        <h3 className="sectionTitle">DESSERTS</h3>
                        {restaurant.menu.desserts.map((item,index) =>(
                            <MenuItem key={index} item={item} index={index}/>
                            
                        ))}
                    </section>
                </div>
                <button className="orderButton">Commander</button>
            </div>
        </div>
    
    </>
   )
        

   
}
