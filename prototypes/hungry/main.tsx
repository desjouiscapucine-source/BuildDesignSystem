// Hungry — iPhone screens to book a restaurant table in under 5 minutes (B190): restaurants, restaurant detail, booking.
// Built only with components from "@ds/components", inside the shared Screen layout.
import { StrictMode, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import "../_shared/setup";
import "./main.css";
import { Button, Card, IconButton, Select, Tabs, Tag, TextInput } from "@ds/components";
import { Screen } from "../_shared/Screen";
import { HungryLogo, Plate, PlateMark } from "./Mascot";
import { ParisMap } from "./Map";
import { Dish } from "./Dishes";
import { cuisines, days, districts, guests, restaurants, times, unavailableTime, type Restaurant } from "./data";

const firstDay = days[0].value;
const lastDay = days[days.length - 1].value;
/** The time chosen when the booking opens. */
const defaultTime = "20:00";

/** "2026-12-08" → "Mardi 8 décembre". */
function formatDay(value: string) {
  const text = new Date(`${value}T12:00:00`).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const ALL = "all";

/** The card of a restaurant: tags, description and the booking button. */
function RestaurantCard({ restaurant: r, onChoose, compact = false }: { restaurant: Restaurant; onChoose: (restaurant: Restaurant) => void; compact?: boolean }) {
  return (
    <Card title={r.name}>
      <div className="hungry-tags">
        <Tag tone="brand">{r.cuisine}</Tag>
        <Tag>{r.district}</Tag>
        <Tag>{r.price}</Tag>
      </div>
      {!compact && <p>{r.description}</p>}
      <Button variant="secondary" icon="restaurant" onClick={() => onChoose(r)}>
        Réserver
      </Button>
    </Card>
  );
}

/** Screen 1: choose a restaurant (search and filters), as a list or on the map. */
function ChooseRestaurant({ onChoose }: { onChoose: (restaurant: Restaurant) => void }) {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState(ALL);
  const [cuisine, setCuisine] = useState(ALL);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [suggesting, setSuggesting] = useState(false);

  const matches = (r: Restaurant, text: string) =>
    [r.name, r.cuisine, r.district].some((field) => field.toLowerCase().includes(text.trim().toLowerCase()));
  // Suggestions under the search field, from the first letter: name, with the cuisine and the district.
  const suggestions = useMemo(() => (query.trim() ? restaurants.filter((r) => matches(r, query)) : []), [query]);

  const shown = useMemo(
    () =>
      restaurants.filter(
        (r) =>
          (district === ALL || r.district === district) &&
          (cuisine === ALL || r.cuisine === cuisine) &&
          matches(r, query),
      ),
    [query, district, cuisine],
  );
  // A pin hidden by the filters is no longer selected.
  // A restaurant found by the search is already selected: the one chosen in the suggestions, or the only result.
  const selected = shown.find((r) => r.id === selectedId) ?? (shown.length === 1 ? shown[0] : undefined);

  return (
    <>
      <div className="hungry-top">
        <HungryLogo />
      </div>
      <Screen title="Restaurants" subtitle="Réservez en moins de 5 minutes">
        <div className="hungry-search">
          <TextInput
            type="search"
            placeholder="Rechercher un restaurant"
            value={query}
            onChange={(value) => {
              setQuery(value);
              setSuggesting(true);
            }}
            onFocus={() => setSuggesting(true)}
            onBlur={() => setTimeout(() => setSuggesting(false), 150)} // after the click on a suggestion
            onKeyDown={(event) => {
              if (event.key === "Escape") setSuggesting(false);
            }}
          />
          {suggesting && suggestions.length > 0 && (
            // The list never takes the focus from the field (onMouseDown), so the field keeps its text and caret.
            <ul className="hungry-suggestions" aria-label="Suggestions" onMouseDown={(event) => event.preventDefault()}>
              {suggestions.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    className="hungry-suggestion"
                    onClick={() => {
                      setQuery(r.name);
                      setSelectedId(r.id);
                      setSuggesting(false);
                    }}
                  >
                    <span className="ds-text-label">{r.name}</span>
                    <span className="ds-text-body-sm hungry-suggestion-detail">
                      {r.cuisine} · {r.district}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="hungry-filters">
          <Select
            label="Quartier"
            placeholder="Choisir un quartier"
            value={district}
            onChange={setDistrict}
            options={[{ value: ALL, label: "Tous les quartiers" }, ...districts.map((d) => ({ value: d, label: d }))]}
          />
          <Select
            label="Cuisine"
            placeholder="Choisir une cuisine"
            value={cuisine}
            onChange={setCuisine}
            options={[{ value: ALL, label: "Toutes les cuisines" }, ...cuisines.map((c) => ({ value: c, label: c }))]}
          />
        </div>
        <Tabs
          label="Affichage des restaurants"
          tabs={[
            {
              id: "list",
              label: "Liste",
              content:
                shown.length === 0 ? (
                  <p className="hungry-empty">Aucun restaurant ne correspond à votre recherche.</p>
                ) : (
                  <ul className="hungry-list">
                    {shown.map((r) => (
                      <li key={r.id}>
                        <RestaurantCard restaurant={r} onChoose={onChoose} />
                      </li>
                    ))}
                  </ul>
                ),
            },
            {
              id: "map",
              label: "Carte",
              content: (
                <ParisMap restaurants={shown} selectedId={selected?.id ?? null} onSelect={setSelectedId}>
                  {selected ? (
                    <RestaurantCard restaurant={selected} onChoose={onChoose} compact />
                  ) : (
                    <p className="hungry-map-hint">
                      {shown.length === 0
                        ? "Aucun restaurant ne correspond à votre recherche."
                        : "Touchez une assiette pour voir le restaurant."}
                    </p>
                  )}
                </ParisMap>
              ),
            },
          ]}
        />
      </Screen>
    </>
  );
}


/** The day field: the chosen day and a calendar icon; touching it opens the calendar of the device. */
function DatePicker({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const id = useId();
  return (
    <div className="hungry-date">
      <label htmlFor={id} className="ds-text-label">
        {label}
      </label>
      <div className="hungry-date-field">
        <span className="ds-text-body">{formatDay(value)}</span>
        <span className="ds-icon hungry-date-icon" aria-hidden="true">
          calendar_today
        </span>
        <input
          id={id}
          className="hungry-date-input"
          type="date"
          value={value}
          min={firstDay}
          max={lastDay}
          onChange={(event) => event.target.value && onChange(event.target.value)}
        />
      </div>
    </div>
  );
}

/** The time slots: all visible, the chosen one in primary with the mark of the logo. */
function TimeSlots({ time, onChoose }: { time: string | null; onChoose: (time: string) => void }) {
  const slotsId = useId();
  return (
    <div className="hungry-slots" role="group" aria-labelledby={slotsId}>
      <span id={slotsId} className="ds-text-label">
        Heure
      </span>
      <div className="hungry-slots-grid">
        {times.map((t) => (
          <Button
            key={t.value}
            variant={time === t.value ? "primary" : "secondary"}
            aria-pressed={time === t.value}
            disabled={t.full}
            onClick={() => onChoose(t.value)}
          >
            {time === t.value ? (
              <span className="hungry-slot">
                <PlateMark className="hungry-slot-mark" />
                {t.label}
              </span>
            ) : (
              t.label
            )}
          </Button>
        ))}
      </div>
    </div>
  );
}

/** The menu of a restaurant: a section that opens and closes, with the dishes and a carousel of illustrations. */
function Menu({ restaurant: r }: { restaurant: Restaurant }) {
  const [open, setOpen] = useState(true);
  const [slide, setSlide] = useState(0);
  const bodyId = useId();
  if (!r.menu) return null;
  const highlights = r.highlights ?? [];
  return (
    <section className="hungry-menu">
      <button type="button" className="hungry-menu-toggle ds-text-label" aria-expanded={open} aria-controls={bodyId} onClick={() => setOpen(!open)}>
        La carte
        <span className="ds-icon" aria-hidden="true">
          {open ? "expand_less" : "expand_more"}
        </span>
      </button>
      {open && (
        <div id={bodyId} className="hungry-menu-body">
          {r.menu.map((group) => (
            <div key={group.title} className="hungry-menu-group">
              <h2 className="ds-text-body-sm hungry-menu-title">{group.title}</h2>
              <ul>
                {group.dishes.map((dish) => (
                  <li key={dish.name} className="ds-text-body">
                    <span>{dish.name}</span>
                    <span>{dish.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {highlights.length > 0 && (
            <div className="hungry-carousel">
              <ul
                className="hungry-carousel-track"
                tabIndex={0}
                aria-label="Plats à découvrir"
                onScroll={(event) => {
                  const track = event.currentTarget;
                  const first = track.firstElementChild as HTMLElement | null;
                  if (first) setSlide(Math.min(highlights.length - 1, Math.round(track.scrollLeft / first.offsetWidth)));
                }}
              >
                {highlights.map((h) => (
                  <li key={h.dish} className="hungry-carousel-slide">
                    <Dish dish={h.dish} />
                    <span className="ds-text-body">{h.label}</span>
                  </li>
                ))}
              </ul>
              <div className="hungry-carousel-dots" aria-hidden="true">
                {highlights.map((h, i) => (
                  <span key={h.dish} className={i === slide ? "hungry-carousel-dot hungry-carousel-dot--current" : "hungry-carousel-dot"} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

/** Screen 2: the detail of a restaurant, with its menu and reviews; the booking button stays fixed at the bottom. */
function Detail({ restaurant: r, onBack, onBook }: { restaurant: Restaurant; onBack: () => void; onBook: () => void }) {
  return (
    <>
      <div className="hungry-top">
        <IconButton variant="secondary" icon="arrow_back" label="Revenir aux restaurants" onClick={onBack} />
        <HungryLogo />
      </div>
      <Screen title={r.name}>
        {r.photo ? (
          <img className="hungry-photo" src={r.photo} alt={`Salle du restaurant ${r.name}`} />
        ) : (
          <div className="hungry-hero" aria-hidden="true">
            <PlateMark className="hungry-hero-mark" />
          </div>
        )}
        <div className="hungry-tags">
          <Tag tone="brand">{r.cuisine}</Tag>
          <Tag>{r.district}</Tag>
          <Tag>{r.price}</Tag>
        </div>
        {r.rating && (
          <p className="hungry-rating">
            <span className="ds-icon" aria-hidden="true">star</span>
            <span className="ds-text-label">{r.rating.score}</span>
            <span className="ds-text-body">· {r.rating.count} avis</span>
          </p>
        )}
        <p className="hungry-description">{r.description}</p>
        <ul className="hungry-info">
          <li>
            <span className="ds-icon" aria-hidden="true">location_on</span>
            <a className="ds-text-body hungry-link" href={`https://maps.apple.com/?q=${encodeURIComponent(r.address)}`} target="_blank" rel="noopener noreferrer">
              {r.address}
              <span className="ds-icon hungry-link-icon" aria-hidden="true">arrow_outward</span>
              <span className="hungry-visually-hidden"> (ouvre le plan)</span>
            </a>
          </li>
          <li>
            <span className="ds-icon" aria-hidden="true">schedule</span>
            <span className="ds-text-body">{r.hours}</span>
          </li>
          {r.metro && (
            <li>
              <span className="ds-icon" aria-hidden="true">subway</span>
              <span className="ds-text-body">Métro {r.metro.station}</span>
              {r.metro.lines.map((line) => (
                <span
                  key={line.number}
                  className="ds-text-label-sm hungry-line"
                  style={{ "--line-color": line.color, "--line-number-color": line.numberColor } as CSSProperties}
                  role="img"
                  aria-label={`ligne ${line.number}`}
                >
                  {line.number}
                </span>
              ))}
            </li>
          )}
        </ul>
        <Menu restaurant={r} />
        {r.reviews && (
          <section className="hungry-reviews" aria-labelledby={`reviews-${r.id}`}>
            <h2 id={`reviews-${r.id}`} className="ds-text-label hungry-reviews-title">
              Avis
            </h2>
            <ul>
              {r.reviews.map((review) => (
                <li key={review.name} className="hungry-review">
                  <p className="hungry-review-head">
                    <span className="ds-text-label">{review.name}</span>
                    <span className="ds-text-body hungry-review-score">{review.score}</span>
                  </p>
                  <p className="ds-text-body">{review.text}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Screen>
      <div className="hungry-bar">
        <Button onClick={onBook}>Réserver une table</Button>
      </div>
    </>
  );
}

type Status = "form" | "unavailable" | "confirmed";

/** Screen 3: book the table, with the unavailable time slot message and the confirmation. */
function Book({ restaurant, initialDay, initialTime, onBack, onRestart }: { restaurant: Restaurant; initialDay: string; initialTime: string; onBack: () => void; onRestart: () => void }) {
  const [day, setDay] = useState(initialDay);
  const [time, setTime] = useState(initialTime);
  const [people, setPeople] = useState("5");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("form");

  const confirm = () => {
    setSubmitted(true);
    if (!firstName.trim() || !lastName.trim() || !phone.trim()) return;
    setStatus(time === unavailableTime ? "unavailable" : "confirmed");
  };
  const dayLabel = formatDay(day);
  const timeLabel = times.find((t) => t.value === time)?.label ?? "";

  return (
    <>
      <div className="hungry-top">
        <IconButton variant="secondary" icon="arrow_back" label="Revenir au restaurant" onClick={onBack} />
        <HungryLogo />
      </div>
      <Screen title="Réservation" subtitle={`${restaurant.name} · ${restaurant.district}`}>
        {status === "confirmed" ? (
          <>
            <div className="hungry-mascot">
              <Plate state="happy" />
            </div>
            <Card title="Votre table est réservée !">
              <p>
                {restaurant.name}, {dayLabel.toLowerCase()} à {timeLabel}, pour {people} personnes. Un SMS de confirmation
                est envoyé au {phone}.
              </p>
              <Button variant="secondary" onClick={onRestart}>
                Réserver un autre restaurant
              </Button>
            </Card>
          </>
        ) : (
          <div className="hungry-form">
            {status === "unavailable" && (
              <>
                <div className="hungry-mascot">
                  <Plate state="sorry" />
                </div>
                <Card title="Ce créneau n'est plus disponible">
                  <p>Une autre table s'est remplie entre-temps. Choisissez un autre horaire : les créneaux restent libres.</p>
                </Card>
              </>
            )}
            <DatePicker label="Jour" value={day} onChange={setDay} />
            <TimeSlots
              time={time}
              onChoose={(t) => {
                setTime(t);
                setStatus("form");
              }}
            />
            <Select label="Personnes" value={people} onChange={setPeople} options={guests} />
            <TextInput
              label="Prénom"
              icon="person"
              value={firstName}
              onChange={setFirstName}
              required
              error={submitted && !firstName.trim() ? "Indiquez votre prénom pour réserver." : undefined}
            />
            <TextInput
              label="Nom"
              icon="person"
              value={lastName}
              onChange={setLastName}
              required
              error={submitted && !lastName.trim() ? "Indiquez votre nom pour réserver." : undefined}
            />
            <TextInput
              label="Téléphone"
              icon="call"
              helpText="Pour recevoir la confirmation"
              value={phone}
              onChange={setPhone}
              required
              error={submitted && !phone.trim() ? "Indiquez votre téléphone pour recevoir la confirmation." : undefined}
            />
          </div>
        )}
      </Screen>
      {status !== "confirmed" && (
        <div className="hungry-bar">
          <Button onClick={confirm}>Confirmer la réservation</Button>
        </div>
      )}
    </>
  );
}

type ScreenName = "list" | "detail" | "book";

/** The journey on one phone: restaurants, the restaurant detail, the booking, then back to the restaurants. */
function Prototype() {
  const [screen, setScreen] = useState<ScreenName>("list");
  const [restaurant, setRestaurant] = useState<Restaurant>(restaurants[0]);
  const [bookKey, setBookKey] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);

  const goTo = (next: ScreenName) => {
    setScreen(next);
    scroller.current?.scrollTo({ top: 0 }); // the screen scrolls inside the phone, under the status bar
  };
  const choose = (r: Restaurant) => {
    setRestaurant(r);
    goTo("detail");
  };
  const book = () => {
    setBookKey((k) => k + 1); // a new booking starts empty
    goTo("book");
  };

  // All screens stay mounted: the search and the filters of screen 1 are kept when the user comes back.
  return (
    <div className="hungry-stage hungry-stage--single">
      <div className="hungry-device">
        <div className="hungry-phone">
          <div className="hungry-statusbar" aria-hidden="true">
            <span className="ds-text-label hungry-statusbar-time">9:41</span>
            <span className="hungry-island" />
            <span className="hungry-statusbar-icons">
              <span className="ds-icon">signal_cellular_alt</span>
              <span className="ds-icon">wifi</span>
              <span className="ds-icon">battery_full</span>
            </span>
          </div>
          <div className="hungry-scroll" ref={scroller}>
            <div hidden={screen !== "list"}>
              <ChooseRestaurant onChoose={choose} />
            </div>
            <div hidden={screen !== "detail"}>
              <Detail key={restaurant.id} restaurant={restaurant} onBack={() => goTo("list")} onBook={book} />
            </div>
            <div hidden={screen !== "book"}>
              <Book key={bookKey} restaurant={restaurant} initialDay={firstDay} initialTime={defaultTime} onBack={() => goTo("detail")} onRestart={() => goTo("list")} />
            </div>
          </div>
          <div className="hungry-home" aria-hidden="true">
            <span className="hungry-home-bar" />
          </div>
        </div>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Prototype />
  </StrictMode>,
);
