export default function Button({type, text, ...props}){
    return(
        <button type={type} className="bg-[#191f29] rounded-md px-8 py-2 text-center text-white cursor-pointer transition-all hover:bg-[#1d232f]">
            {text}
        </button>
    );
}