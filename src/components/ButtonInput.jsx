export default function ButtonInput({label, type, placeholder, children, onChange, ...props}){
    return(
        <div className="w-full flex flex-col mb-1">
            <label className="bold text-white mb-1 text-md">{label}</label>
            <div className="flex gap-x-2 bg-[#191f29] w-full rounded-md p-1">
                <input type={type} placeholder={placeholder} onChange={onChange} {...props} className="w-full border border-transparent text-white rounded-md h-10 px-4 mb-1 shadow-xs focus:outline-none"/>
                <button type="submit" className="items-center p-2 rounded-md bg-[#30384b] text-white cursor-pointer hover:bg-[#222735]">
                    {children}
                </button>
            </div>
        </div>
    );
}
