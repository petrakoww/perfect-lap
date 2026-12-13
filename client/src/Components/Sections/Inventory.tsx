import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { formatNum } from "../../utils/common";
import ICar from "../../types/models";
import {
  FuelType,
  InventoryState,
  PaginationData,
  SortType,
} from "../../types/common";
import { useContactForm } from "../../Context/FormDataContext";
import { CarStatus } from "../../enums/common";
import { NotAssigned } from "../../constants/common";
import { Pagination } from "../Pagination";

const PAGE_SIZE = 9;

export const InventorySection = ({
  setSelectedCar,
  setSelectedImage,
}: {
  setSelectedCar: (car: ICar | null) => void;
  setSelectedImage: (index: number) => void;
}) => {
  const { t } = useTranslation();

  const [inventoryState, setInventoryState] =
    useState<InventoryState>("loading");
  const [inventory, setInventory] = useState<ICar[]>([]);
  const [search, setSearch] = useState("");
  const [fuel, setFuel] = useState<FuelType>();
  const [sort, setSort] = useState<SortType>("newest");
  const { updateFormData } = useContactForm();

  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: 9,
    total: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams();

    const normalizedSearch = search.trim();

    const timeoutId = window.setTimeout(() => {
      if (normalizedSearch) {
        query.set("search", normalizedSearch);
      }

      if (fuel) {
        query.set("fuelType", fuel);
      }

      query.set("sort", sort);
      query.set("pageIndex", String(pageIndex));
      query.set("pageSize", String(PAGE_SIZE));

      setInventoryState("loading");

      fetch(`${import.meta.env.VITE_SERVER_URL}/api/cars?${query.toString()}`, {
        signal: controller.signal,
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Failed to load cars");
          }

          return response.json();
        })
        .then((data: { cars: ICar[]; pagination: PaginationData }) => {
          if (controller.signal.aborted) return;

          setInventory(Array.isArray(data.cars) ? data.cars : []);

          setPagination(data.pagination);
          setInventoryState("ready");

          // Backend връща 1-based page
          const serverPageIndex = data.pagination.page - 1;

          if (serverPageIndex !== pageIndex) {
            setPageIndex(serverPageIndex);
          }
        })
        .catch((error) => {
          if (controller.signal.aborted) return;

          console.error("Error loading cars:", error);
          setInventoryState("error");
        });
    }, 250);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [fuel, search, sort, pageIndex]);

  const handleCarInquiry = (car: ICar) => {
    updateFormData({
      service: "buy",
      message: t("inventory.carInquiry", {
        title: `${car.brand} ${car.model}`,
        year: car.year,
        price: formatNum(car.price),
      }),
    });
  };

  const openCarModal = (car: ICar) => {
    setSelectedImage(0);
    setSelectedCar(car);
  };

  return (
    <section className="inventory" id="inventory">
      <div className="container">
        <div className="section-top">
          <div>
            <div className="eyebrow">{t("inventory.sectionInfo")}</div>
            <h2 className="section-heading">{t("inventory.title")}</h2>
          </div>
          <p className="section-copy">{t("inventory.description")} </p>
        </div>

        <div className="inventory-tools">
          <input
            type="search"
            placeholder={t("inventory.filters.brand.placeholder")}
            aria-label="Search vehicle"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPageIndex(0);
            }}
          />
          <select
            aria-label="Filter by fuel"
            value={fuel ?? ""}
            onChange={(event) => {
              setFuel(
                event.target.value
                  ? (event.target.value as FuelType)
                  : undefined,
              );
              setPageIndex(0);
            }}
          >
            <option value="">{t("inventory.filters.fuel.options.all")}</option>
            <option value="petrol">
              {t("inventory.filters.fuel.options.petrol")}
            </option>
            <option value="diesel">
              {t("inventory.filters.fuel.options.diesel")}
            </option>
            <option value="hybrid">
              {t("inventory.filters.fuel.options.hybrid")}
            </option>
            <option value="plugInHybrid">
              {t("inventory.filters.fuel.options.plugInHybrid")}
            </option>
            <option value="electric">
              {t("inventory.filters.fuel.options.electric")}
            </option>
            <option value="lpg">
              {t("inventory.filters.fuel.options.lpg")}
            </option>
            <option value="cng">
              {t("inventory.filters.fuel.options.cng")}
            </option>
            <option value="hydrogen">
              {t("inventory.filters.fuel.options.hydrogen")}
            </option>
            <option value="other">
              {t("inventory.filters.fuel.options.other")}
            </option>
          </select>
          <select
            aria-label="Sort by"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as SortType);
              setPageIndex(0);
            }}
          >
            <option value="newest">{t("inventory.sort.options.newest")}</option>
            <option value="price-up">
              {t("inventory.sort.options.priceAsc")}
            </option>
            <option value="price-down">
              {t("inventory.sort.options.priceDesc")}
            </option>
            <option value="yearAsc">
              {t("inventory.sort.options.yearAsc")}
            </option>
            <option value="yearDesc">
              {t("inventory.sort.options.yearDesc")}
            </option>
          </select>
        </div>
        <div className="inventory-grid" aria-live="polite">
          {inventoryState === "loading" && (
            <p className="inventory-message">{t("inventory.loading")}</p>
          )}
          {inventoryState === "error" && (
            <p className="inventory-message">{t("inventory.loadingError")}</p>
          )}
          {inventoryState === "ready" && !inventory.length && (
            <p className="inventory-message">
              {search.trim() || fuel
                ? t("inventory.noMatchingVehicles")
                : t("inventory.noAvailableVehicles")}
            </p>
          )}
          {inventoryState === "ready" &&
            inventory.map((car) => (
              <article className="car-card" key={car._id}>
                <div
                  className={`car-photo${car.image ? "" : " empty"}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${car.brand} ${car.model}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => openCarModal(car)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openCarModal(car);
                    }
                  }}
                >
                  <img
                    src={
                      car.image
                        ? `${import.meta.env.VITE_SERVER_URL}/public/cars/${car.image}`
                        : `${import.meta.env.VITE_SERVER_URL}/public/assets/logo.png`
                    }
                    alt={car.brand || NotAssigned}
                    loading="lazy"
                  />

                  {(car.status === CarStatus.reserved ||
                    car.status === CarStatus.sold) && (
                    <span className={`car-status ${car.status}`}>
                      {t(`inventory.carStatus.${car.status}`)}
                    </span>
                  )}
                </div>
                <div className="car-body">
                  <h3 className="car-title">
                    {car.brand} {car.model}
                  </h3>
                  <div className="car-specs">
                    <span>
                      {car.year} {t("inventory.year")}
                    </span>
                    <span>
                      {formatNum(car.odometer)} {t("inventory.km")}
                    </span>
                    <span>{t(`inventory.fuelTypes.${car.fuelType}`)}</span>
                    <span>
                      {t(`inventory.gearboxTypes.${car.gearboxType}`)}
                    </span>
                    <span title={car.description} className="car-description">
                      {car.description}
                    </span>
                  </div>
                  <div className="car-price">{`${formatNum(car.price)} €`}</div>
                  <div className="pl-card-buttons">
                    <a
                      className="btn btn-primary"
                      href="#contact-us"
                      onClick={() => handleCarInquiry(car)}
                    >
                      {t("common.makeARequest")} ↗
                    </a>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => openCarModal(car)}
                    >
                      {t("inventory.view")} →
                    </button>
                  </div>
                </div>
              </article>
            ))}
        </div>

        {inventoryState === "ready" && pagination.totalPages > 1 && (
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            previousLabel={t("inventory.pagination.previous")}
            nextLabel={t("inventory.pagination.next")}
            onPageChange={(newPage) => {
              setPageIndex(newPage - 1);

              document.getElementById("inventory")?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
            }}
          />
        )}
      </div>
    </section>
  );
};
