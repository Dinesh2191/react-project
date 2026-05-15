import { useSearchParams } from "react-router-dom";

function Products(){
    const [SearchParams]= useSearchParams();

    const search = SearchParams.get("search");

    return(
        <div>
            <h2>search result: {search}</h2>
        </div>
    )
}
export default Products;