import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  isVisible: boolean;
  onClick: () => void;
  onClose: () => void;
}

function DropDown({ children, isVisible, onClick, onClose }: Props) {
  return (
    <>
      <button className="btn-browse" onClick={onClick}>
        Browse Breeds
      </button>

      {isVisible && (
        <>
          <div className="dropdown-overlay" onClick={onClose} />
          <div className="breeds-panel">
            <div className="breeds-panel-header">
              <h3 className="breeds-panel-title">Select a Breed</h3>
              <button className="btn-close-panel" onClick={onClose} aria-label="Close">
                &#x2715;
              </button>
            </div>
            <ul className="breeds-grid">
              {children}
            </ul>
          </div>
        </>
      )}
    </>
  );
}

export default DropDown;