import MainLayout from "../Layouts/MainLayout";
import Input from "../../components/Input";
import ButtonInput from "../../components/ButtonInput";
import BookCard from "../../components/BookCard";

import { generateQuote } from "../../services/External/QuotesServices";
import { useEffect, useState } from "react";

export default function Home(){
    const [quote, setQuote] = useState({});

    useEffect(() => {
        const getQuote = async () => {
            const response = await generateQuote();

            setQuote(response);
        }

        getQuote();
    }, []);

    return(
        <MainLayout>
            <div className="w-full bg-[#191f29] h-80 p-4 mb-6 rounded-md flex">
                <div className="flex w-full p-2 justify-center gap-x-4">
                    <img src="/read-logo.svg" alt="Banner image" className="hidden md:block" />
                    <div className="flex flex-col justify-center text-white">
                        <p className="font-bold text-lg mb-2">"{quote.quote ?? '...'}"</p>
                        <p className="text-sm mb-2">{quote.author}</p>
                    </div>
                </div>
            </div>

            <form onSubmit={null} className="w-1/3 p-2 my-6 h-20 flex justify-center items-center mx-auto">
                <ButtonInput 
                    label={"Procure sua HQ ou Livro aqui!"} 
                    type={"text"} 
                    placeholder={"Procure aqui"} 
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                    </svg>
                </ButtonInput>
            </form>

            <div className="w-full py-4 mb-6 rounded-md my-4">
                <div className="grid gap-5 md:gap-10 grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
                    <BookCard
                        link={"/teste"}
                        image={"image.png"}
                        title={"ajkfkfakf"}
                        author={"kakfga"}
                    />
                </div>
            </div>
        </MainLayout>
    );
}