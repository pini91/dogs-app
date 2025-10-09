

function DropDown() {
    return(
        <div className="dropdown">
            <button className="btn btn-primary ms-4">Dogs
                <i className="fa fa-caret-down"></i>
            </button>
            <div className="dropdown-content">
                <ul></ul>
            </div>
        </div> 
    )
}

export default DropDown