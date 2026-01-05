import { NavLink, useNavigate } from "react-router-dom";
import { Toolbar } from 'primereact/toolbar'
const Header=()=>{
    const navigate = useNavigate();
    const rightContent = (
        <div className="flex flex-wrap align-items-center gap-3">
            <NavLink to="/">
        startGame
            </NavLink>
            <NavLink to="/">
        newGame
            </NavLink>
        </div>
    );
    const start="GX"

    return(
<Toolbar
                right={rightContent}
                start={start}
                style={{
                    backgroundColor: 'blue',
                    textDecoration: 'none',
                    boxShadow: 'none',
                    border: 'none',
                    height: '10vh',
                    minHeight: 'unset',
                    padding: '0 0rem'
                }}
            />
    )
}
export default Header