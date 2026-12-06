// Hungry — iPhone screens to book a restaurant table in under 5 minutes (B190): restaurants, restaurant detail, booking.
// Built only with components from "@ds/components", inside the shared Screen layout.
import { StrictMode, useId, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "../_shared/setup";
import "./main.css";
import { Button, Card, IconButton, Select, Tabs, Tag, TextInput } from "@ds/components";
import { Screen } from "../_shared/Screen";
import { HungryLogo, Plate, PlateMark } from "./Mascot";
import { ParisMap } from "./Map";
import { cuisines, days, districts, guests, restaurants, times, unavailableTime, type Restaurant } from "./data";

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


/** Screen 2: the detail of a restaurant, with tonight's time slots and the booking button. */
function Detail({ restaurant: r, onBack, onBook }: { restaurant: Restaurant; onBack: () => void; onBook: (time: string) => void }) {
  return (
    <>
      <div className="hungry-top">
        <IconButton variant="secondary" icon="arrow_back" label="Revenir aux restaurants" onClick={onBack} />
        <HungryLogo />
      </div>
      <Screen title={r.name}>
        <div className="hungry-hero" aria-hidden="true">
          <PlateMark className="hungry-hero-mark" />
        </div>
        <div className="hungry-tags">
          <Tag tone="brand">{r.cuisine}</Tag>
          <Tag>{r.district}</Tag>
          <Tag>{r.price}</Tag>
        </div>
        <p className="hungry-description">{r.description}</p>
        <ul className="hungry-info">
          <li>
            <span className="ds-icon" aria-hidden="true">location_on</span>
            <span className="ds-text-body">{r.address}</span>
          </li>
          <li>
            <span className="ds-icon" aria-hidden="true">schedule</span>
            <span className="ds-text-body">{r.hours}</span>
          </li>
        </ul>
        <div className="hungry-slots" role="group" aria-labelledby="hungry-tonight">
          <span id="hungry-tonight" className="ds-text-label">
            Créneaux ce soir
          </span>
          <div className="hungry-slots-grid">
            {times.map((t) => (
              <Button key={t.value} variant="secondary" disabled={t.full} onClick={() => onBook(t.value)}>
                {t.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="hungry-form">
          <Button onClick={() => onBook("20:00")}>Réserver une table</Button>
        </div>
      </Screen>
    </>
  );
}
type Status = "form" | "unavailable" | "confirmed";

/** Screen 3: book the table, with the unavailable time slot message and the confirmation. */
function Book({ restaurant, initialTime, onBack, onRestart }: { restaurant: Restaurant; initialTime: string; onBack: () => void; onRestart: () => void }) {
  const [day, setDay] = useState(days[0].value);
  const [time, setTime] = useState(initialTime);
  const [people, setPeople] = useState("5");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const slotsId = useId();
  const [status, setStatus] = useState<Status>("form");

  const confirm = () => {
    setSubmitted(true);
    if (!firstName.trim() || !lastName.trim() || !phone.trim()) return;
    setStatus(time === unavailableTime ? "unavailable" : "confirmed");
  };
  const dayLabel = days.find((d) => d.value === day)?.label ?? "";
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
            <Select label="Jour" value={day} onChange={setDay} options={days} />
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
                    onClick={() => {
                      setTime(t.value);
                      setStatus("form");
                    }}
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
            <Button onClick={confirm}>Confirmer la réservation</Button>
          </div>
        )}
      </Screen>
    </>
  );
}

type ScreenName = "list" | "detail" | "book";

/** The journey on one phone: restaurants, the restaurant detail, the booking, then back to the restaurants. */
function Prototype() {
  const [screen, setScreen] = useState<ScreenName>("list");
  const [restaurant, setRestaurant] = useState<Restaurant>(restaurants[0]);
  const [bookKey, setBookKey] = useState(0);
  const [bookTime, setBookTime] = useState("20:00");
  const scroller = useRef<HTMLDivElement>(null);

  const goTo = (next: ScreenName) => {
    setScreen(next);
    scroller.current?.scrollTo({ top: 0 }); // the screen scrolls inside the phone, under the status bar
  };
  const choose = (r: Restaurant) => {
    setRestaurant(r);
    goTo("detail");
  };
  const book = (time: string) => {
    setBookTime(time);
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
              <Detail restaurant={restaurant} onBack={() => goTo("list")} onBook={book} />
            </div>
            <div hidden={screen !== "book"}>
              <Book key={bookKey} restaurant={restaurant} initialTime={bookTime} onBack={() => goTo("detail")} onRestart={() => goTo("list")} />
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
