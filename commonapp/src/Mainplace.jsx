import Card from "./Card";
function Mainplace(props){
    return (
        <main>
            <h2>
                Main Content
            </h2>
            {props.cards.map(function(card,index){
                return (
                    <Card
                    key={index}
                    title={card.title}
                    description={card.description}
                    onClick={function(){
                        props.onCardClick(card);
                    }}/>
                )
            })}
            
        </main>
    );
}
export default Mainplace;