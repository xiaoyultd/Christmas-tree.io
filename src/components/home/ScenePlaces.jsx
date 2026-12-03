import { sceneById } from '@/components/home/applicationScenes';

function Photo({ id }) {
  const { src, alt, label, note, aspect } = sceneById(id);
  return (
    <figure>
      <img src={src} alt={alt} className={`w-full ${aspect} object-cover rounded-[1.75rem]`} />
      <figcaption className="mt-3 font-inter">
        <div className="text-navy font-semibold">{label}</div>
        {note ? <div className="text-sm text-navy/60 mt-1 leading-6">{note}</div> : null}
      </figcaption>
    </figure>
  );
}

function Chapter({ kicker, title, text, children, tone = 'bg-white' }) {
  return (
    <section className={`${tone} py-16 md:py-24`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
        <div className="max-w-3xl mb-10">
          <div className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">{kicker}</div>
          <h2 className="text-4xl md:text-5xl font-bold text-navy leading-tight mb-4">{title}</h2>
          <p className="text-navy/70 leading-7">{text}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function ScenePlaces() {
  return (
    <>
      <Chapter
        kicker="In the home"
        title="Entries, hallways, and bedrooms."
        text="A full tree belongs in the living room, and that scene leads the rotation above. Narrower rooms are where buyers look at slim and pencil profiles: an apartment entry, a hallway, or a bedroom corner."
        tone="bg-white"
      >
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <Photo id="entry" />
          <Photo id="bedroom" />
        </div>
      </Chapter>

      <Chapter
        kicker="Around the house"
        title="Porch, facade, yard, and driveway."
        text="Front-of-house displays for an American residence: a covered porch, and the walk between the lawn and the driveway. These pictures are settings only. They are not a weather, UV, or outdoor rating. Ask which model fits the place you have in mind."
        tone="bg-[#f6f1ea]"
      >
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <Photo id="porch" />
          <Photo id="driveway" />
        </div>
      </Chapter>

      <Chapter
        kicker="In the store"
        title="On the supermarket floor."
        text="A seasonal aisle with trees standing in the walkway and decorations on the shelves. The same kind of floor display is what gift and furniture shops ask for when they want the tree seen before the box."
        tone="bg-white"
      >
        <Photo id="store" />
      </Chapter>

      <Chapter
        kicker="Hospitality and work"
        title="Lobby, dining room, reception."
        text="Hotels, restaurants, and offices use a tree as the first thing a guest sees. The pictures show the room, not a special commercial grade."
        tone="bg-[#f6f1ea]"
      >
        <div className="grid gap-8 lg:gap-12">
          <Photo id="hotel" />
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <Photo id="restaurant" />
            <Photo id="office" />
          </div>
        </div>
      </Chapter>

      <Chapter
        kicker="Larger rooms and public places"
        title="Atrium, church, hall, square, and park."
        text="Buyers also describe mall atriums, churches, exhibition halls, civic plazas, and parks. The trees in these pictures show the kind of display. They are not a claim that the catalog includes giant tower trees, and they are not an outdoor rating. Published heights stay on each series, and the quotation confirms the fit."
        tone="bg-white"
      >
        <div className="grid gap-8 lg:gap-12">
          <Photo id="mall" />
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <Photo id="church" />
            <Photo id="exhibition" />
            <Photo id="plaza" />
            <Photo id="park" />
          </div>
        </div>
      </Chapter>
    </>
  );
}
