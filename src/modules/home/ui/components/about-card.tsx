import CardContainer from "@/components/card-container";

const AboutCard = () => {
  return (
    <CardContainer>
      <div className="flex flex-col p-12 gap-[128px]">
        <h1 className="text-3xl">About</h1>
        <div className="flex flex-col gap-2 font-light">
          <p>
            With a focus on both candid moments and stunning landscapes, I
            strive to evoke emotion and tell authentic stories through my work. My
            photography blends the rawness of everyday life with the artistry of
            fine art, allowing viewers to connect with each image on a deeper
            level.
          </p>

          <p>
        Our work lives at the intersection of street photography, portraiture, and photojournalism, blending documentary realism with artistic expression. Whether capturing communities, culture, movement, or identity, the goal remains the same: to create images that make people feel, reflect, and see differently.
        Because photography has power to preserve history, humanize and remember.
          </p>
        </div>
      </div>
    </CardContainer>
  );
};

export default AboutCard;
