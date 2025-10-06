interface QuoteProps {
  category?: string;
}

const Quote = ({ category }: QuoteProps) => {
  const quotes: Record<string, string> = {
    dogs: "Dogs are not our whole life, but they make our lives whole. - Roger Caras",
    cats: "Time spent with cats is never wasted. - Sigmund Freud",
    birds: "A bird doesn't sing because it has an answer, it sings because it has a song. - Maya Angelou",
    fish: "The sea, once it casts its spell, holds one in its net of wonder forever. - Jacques Cousteau",
    default: "Pets leave paw prints on our hearts. ❤️"
  };

  const quote = category ? quotes[category] || quotes.default : quotes.default;

  return (
    <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-b">
      <div className="container mx-auto px-4 py-4">
        <p className="text-center text-sm md:text-base italic text-foreground/80 animate-fade-in">
          "{quote}"
        </p>
      </div>
    </div>
  );
};

export default Quote;
