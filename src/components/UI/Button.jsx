export default function Button({ children, handleClick, className }) {
    return (
        <button
            className={`button-css ${className}`}
            onClick={handleClick}
        >
            {children}
        </button>
    );
}