import { useState } from "react"
import './Lottery.css'
import { genRandom,sum } from "./helper"
import Ticket from "./Ticket";
export default function Lottery({n,winning}){
    let [tickets, setTickets] = useState(genRandom(3));
    let isWinning = sum(tickets) === winning;
    function BuyClick(){
        setTickets(genRandom(n));
    }   
    return (
        <div>
            
            <h1>Lottery</h1>
            <div className="tickets">
                <Ticket ticket={tickets} />
            </div>
              <br />
            <button onClick={BuyClick}>Buy Ticket</button>
          
            <h3>{isWinning ? "Congratulations! You won!" : "Sorry, you lost."}</h3>
        </div>
    );
}