function Photo({ src, alt, label, note, aspect }) {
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
        text="The living room above takes a full tree. Narrower rooms are where buyers look at slim and pencil profiles: an apartment entry, a hallway, or a bedroom corner."
        tone="bg-white"
      >
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <Photo src="/scenes/entry.webp" aspect="aspect-[3/4]" label="Apartment entry" note="A pencil tree beside the door, narrow enough for a hallway." alt="Slim pencil Christmas tree with lights in an apartment entry next to a white door" />
          <Photo src="/scenes/bedroom.webp" aspect="aspect-[3/4]" label="Bedroom" note="A tree kept in the corner of a bedroom, clear of the bed." alt="Christmas tree with warm lights standing in the corner of a bedroom" />
        </div>
      </Chapter>

      <Chapter
        kicker="Around the house"
        title="Porch, facade, yard, and driveway."
        text="Front-of-house displays for an American residence: a covered porch, and the walk between the lawn and the driveway. These pictures are settings only. They are not a weather, UV, or outdoor rating. Ask which model fits the place you have in mind."
        tone="bg-[#f6f1ea]"
      >
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <Photo src="/scenes/porch.webp" aspect="aspect-[4/3]" label="Covered porch" note="Tree, door, and facade read together." alt="Christmas tree with lights standing on the covered porch of a white American house" />
          <Photo src="/scenes/driveway.webp" aspect="aspect-[4/3]" label="Front yard and driveway" note="Placed on the walk in front of the garage." alt="Christmas tree with lights on the front walk of an American house beside the driveway" />
        </div>
      </Chapter>

      <Chapter
        kicker="In the store"
        title="On the supermarket floor."
        text="A seasonal aisle with trees standing in the walkway and decorations on the shelves. The same kind of floor display is what gift and furniture shops ask for when they want the tree seen before the box."
        tone="bg-white"
      >
        <Photo src="/scenes/store.webp" aspect="aspect-[4/3]" label="Supermarket aisle" note="Full trees on the floor, smaller decorated trees on the shelf." alt="Three artificial Christmas trees standing in a bright supermarket aisle between shelves of ornaments" />
      </Chapter>

      <Chapter
        kicker="Hospitality and work"
        title="Lobby, dining room, reception."
        text="Hotels, restaurants, and offices use a tree as the first thing a guest sees. The pictures show the room, not a special commercial grade."
        tone="bg-[#f6f1ea]"
      >
        <div className="grid gap-8 lg:gap-12">
          <Photo src="/scenes/hotel.webp" aspect="aspect-[4/3]" label="Hotel lobby" note="Beside the reception desk." alt="Decorated Christmas tree in a hotel lobby next to a marble reception desk" />
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <Photo src="/scenes/restaurant.webp" aspect="aspect-[4/3]" label="Restaurant" note="A decorated tree on the table by the window." alt="Decorated tabletop Christmas tree on a set restaurant table beside a window" />
            <Photo src="/scenes/office.webp" aspect="aspect-[4/3]" label="Office reception" note="In the waiting area, in daylight." alt="Christmas tree with lights in a bright office reception beside lounge chairs" />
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
          <Photo src="/scenes/mall.webp" aspect="aspect-[4/3]" label="Shopping-mall atrium" note="A center-court tree under the skylight." alt="Large Christmas tree standing in the center of a shopping mall atrium" />
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <Photo src="/scenes/church.webp" aspect="aspect-[4/3]" label="Church" note="In the side aisle, among the pews." alt="Christmas tree with lights standing in the aisle of a church" />
            <Photo src="/scenes/exhibition.webp" aspect="aspect-[4/3]" label="Exhibition hall" note="At the entrance of a convention space." alt="Christmas tree with lights in a bright exhibition hall" />
            <Photo src="/scenes/plaza.webp" aspect="aspect-[4/3]" label="Civic plaza" note="A square in front of a public building. The height shown is the photograph, not a catalog size." alt="Large Christmas tree with lights planted in a stone planter in a civic plaza" />
            <Photo src="/scenes/park.webp" aspect="aspect-[4/3]" label="Park" note="A lawn display. Outdoor suitability is confirmed per model, not assumed from this picture." alt="Christmas tree with lights standing on a park lawn beside a path" />
          </div>
        </div>
      </Chapter>
    </>
  );
}
