
import { ReactNode } from "react";

interface Props{
    children: React.ReactNode;
    isVisible:boolean;
    onClick:()=>void;
    onClose:()=> void;
}

function DropDown({children,isVisible, onClick, onClose}:Props) {
    return(
        <div className='dropdown'>
            <button className='btn btn-primary dropdown-toggle ms-4' type='button' data-bs-toggle='dropdown' onClick={onClick}>Dogs
            </button>
            <button type='button' 
                className='btn-close ' 
                data-bs-dismiss='alert' 
                aria-label='Close' 
                onClick={onClose} 
                style={{
                    display:isVisible?'inline':'none'
                }}
            ></button>
            <div className ='dropdown-content '>
                <ul className='dropdown-menu  list-unstyled' 
                style={{
                    display: isVisible?'grid' : 'none',
                    gridTemplateColumns: 'repeat(9, 1fr)',
                    // gap: '10px',
                    // width: '400px' 
                }}
                >
                    {children}
                </ul>
            </div>
        </div> 
    )
}

export default DropDown