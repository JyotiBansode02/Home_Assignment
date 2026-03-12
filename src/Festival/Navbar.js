import { Link } from "react-router-dom";

export const Navbar=()=>{
    
    return(
        <div style={{display:'block',backgroundColor:"lightpink"}}>
         <nav style={{ display: 'flex',justifyContent:'center', gap: '20px', padding: '20px'}}>
        <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/jan">Jan</Link> 
        <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/feb">Feb</Link>
        <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/mar">Mar</Link>
         <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/apr">Apr</Link>
        <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/may">May</Link> 
        <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/jun">Jun</Link>
        <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/jul">Jul</Link> 
        <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/aug">Aug</Link>
        <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/sep">Sep</Link>
         <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/oct">Oct</Link>
        <Link  style={{color:'black',fontWeight:'600',textDecoration:'none'}}to="/nov">Nov</Link>
         <Link style={{color:'black',fontWeight:'600',textDecoration:'none'}} to="/dec">Dec</Link>
      </nav>
        </div>
    )
}