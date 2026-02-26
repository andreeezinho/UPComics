export default function Input({label, type, placeholder, name, ...props}){
    return(
        <div className="w-full flex flex-col mb-1">
            <label className="bold text-white mb-1 text-md">{label}</label>
            <input type={type} name={name} placeholder={placeholder} {...props} className="border border-transparent bg-[#191f29] text-white rounded-md h-10 px-4 mb-1 shadow-xs focus:outline-none focus:border-[#30384b]"/>
        </div>
    );
}