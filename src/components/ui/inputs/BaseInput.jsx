function BaseInput({ name, placeHolder, error, theme, value, onChange, className }) {
    
    return (
        <div className="w-full flex flex-col gap-2">
            {
                name &&
                    <p className={`${name === "" ? "hidden" : "block"} capitalize`}>{name}</p>
            }
            <input
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeHolder}
                className={`${className} outline-0 border ${theme.border} shadow-md transition-all focus:ring focus:ring-gray-600 focus:rounded-md`} 
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    )
}

export default BaseInput