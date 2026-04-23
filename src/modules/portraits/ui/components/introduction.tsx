import CardContainer from "@/components/card-container";

export const Introduction = () => (
  <CardContainer>
    <div className="flex flex-col p-12 gap-32">
      <h1 className="text-4xl">Portraits</h1>
      <div className="flex flex-col gap-4 font-light">
        <p>
          Capturing the essence of humanity through intimate portrait photography.
          From candid moments to posed expressions, each portrait tells a personal
          story and connects us to the people and places we encounter.
        </p>
      </div>
    </div>
  </CardContainer>
);