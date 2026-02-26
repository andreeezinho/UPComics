import { NavLink } from "react-router-dom";

export default function BookCard({link, image, title, author, ...props}){
    return(
        <NavLink to={link} className="w-full p-4 flex flex-col bg-[#191f29] rounded-md border border-[#30384b] text-white transition-all hover:bg-[#1d232f]">
            <img src={image} alt="Capa do livro" className="rounded-md mx-auto w-25 h-45 md:w-35 md:h-55 pb-2" />
            <p className="text-sm font-bold mt-3 border-t-2 border-[#0e1216] pt-3">{title}</p>
            <p className="text-xs mt-3">{author}</p>
        </NavLink>
    );
}