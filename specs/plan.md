# Tata 1mg Public Website Test Plan

## Application Overview

Plan for public, anonymous browser coverage of the live Tata 1mg website at https://www.1mg.com/?wpsrc=Bing+Organic+Search. Focuses on homepage location and navigation, medicine search and cart behavior, lab-test browsing and booking gates, and doctor-consultation information. All scenarios are independent and should run in a new Playwright browser context with no login and no persisted cookies/local storage. The observed default location was Gurgaon. A marketing/callback prompt and third-party ad content may appear and should not block core interactions. The isolated /cart was empty in the latest run; an earlier browser session showed Gaviscon before any deliberate medicine add action, so the cart scenario records any prepopulated OTC item as an environment-specific baseline rather than assuming it is empty. Prices, availability, promotional content, inventory, and delivery slots are dynamic. Do not enter real personal data, request an OTP, submit a real order, or complete an external consultation enrollment.

## Test Scenarios

### 1. Anonymous Commerce

**Seed:** `tests/seed.spec.ts`

#### 1.1. Anonymous homepage loads with usable location and navigation

**File:** `tests/homepage/homepage-anonymous.spec.ts`

**Steps:**
  1. Start a new browser context with empty cookies, local storage, and session storage. Navigate to https://www.1mg.com/?wpsrc=Bing+Organic+Search.
    - expect: The public homepage loads without authentication and displays the Tata 1mg title/branding.
    - expect: Primary navigation includes Medicines, Lab Tests, Consult Doctors, Offers, cart, and Need Help entry points.
  2. Inspect the location and medicine-search fields. If a promotional callback/ad overlay is visible, dismiss it using its close control.
    - expect: The location field is available and is prefilled with Gurgaon in the observed default state.
    - expect: The medicine search field is usable; any promotional prompt is dismissible and does not prevent navigation or search.

#### 1.2. Medicine search suggestions and results

**File:** `tests/search/medicine-search.spec.ts`

**Steps:**
  1. From a fresh anonymous homepage, enter “digital thermometer” in the medicine and health-products search field.
    - expect: Relevant suggestions may appear and do not require login; their absence does not block submitting the query.
  2. Press Enter to submit the query, whether or not suggestions appeared.
    - expect: The browser navigates to a search URL containing the encoded query, such as /search/all?name=digital%20thermometer.
    - expect: The results page shows thermometer products, product prices, Add to cart controls, and brand filters.

#### 1.3. Search handles a query with no matching products

**File:** `tests/search/medicine-search-no-results.spec.ts`

**Steps:**
  1. In a fresh anonymous context, search for a distinctive impossible term such as “zzqvnonexistentproduct8472” and submit it.
    - expect: No unrelated product is presented as an exact match.
    - expect: The page shows a clear no-results state or an empty result set without a broken page or uncaught user-facing error.
  2. Clear the query, enter “digital thermometer”, and submit again.
    - expect: The user can recover from the no-results state and obtain normal product results.

#### 1.4. Add a single medicine from search results

**File:** `tests/search/medicine-add-to-cart.spec.ts`

**Steps:**
  1. In a fresh context, submit a search for “digital thermometer” and identify one specific result tile by product name.
    - expect: The target product tile exposes its own Add to cart control; the action is scoped to one product rather than a page-wide ambiguous button.
  2. Click Add to cart for that product only.
    - expect: The cart count increases by one relative to the starting count.
    - expect: The selected product is added without requiring sign-in.
  3. Open the cart and inspect its contents.
    - expect: The selected product appears in the cart with quantity and price information.
    - expect: Any preloaded unrelated OTC item is reported separately in the cart baseline scenario.

#### 1.5. Fresh anonymous medicine cart state

**File:** `tests/cart/medicine-cart-fresh-state.spec.ts`

**Steps:**
  1. Open /cart directly in a new anonymous browser context before adding any product.
    - expect: The cart route loads and shows either its empty state or any prepopulated OTC products, with no product added by the test.
    - expect: If an OTC product is present despite no action in the test, record its visible name as a prepopulated-cart annotation; otherwise verify the empty-cart message. The latest isolated run was empty, while an earlier browser session showed Gaviscon Oral Suspension.

### 2. Anonymous Lab Tests

**Seed:** `tests/seed.spec.ts`

#### 2.1. Browse full-body lab packages in the default city

**File:** `tests/labs/lab-package-browse.spec.ts`

**Steps:**
  1. In a fresh anonymous context, open /labs/ and verify the lab landing page and location field.
    - expect: The lab service page loads publicly with test/package search, service categories, and home-collection information.
    - expect: The city field is prefilled with Gurgaon in the observed default state.
  2. Select the Full Body Packages category.
    - expect: A city-specific full-body package listing loads for Gurgaon.
    - expect: Package cards expose package name, test count, report-time estimate, discounted price, and a BOOK control.

#### 2.2. Add a lab package and review the lab cart

**File:** `tests/labs/lab-package-cart.spec.ts`

**Steps:**
  1. In a fresh context, navigate to the Full Body Packages listing and select the package's Add to Cart control (the nested BOOK label is a separate accessible control).
    - expect: The package is added without requiring login and an added confirmation identifies the package and price.
  2. Open /labs/cart from the cart indicator and inspect the item and bill summary.
    - expect: The cart lists the selected package, lab provider, MRP, discount, amount due, and collection city.
    - expect: The user can remove the item and can review optional services such as hard-copy reports.
    - expect: Prices may vary from the observed Comprehensive Gold package price of ₹2499.

#### 2.3. Anonymous lab booking is gated by address and sign-in

**File:** `tests/labs/lab-booking-anonymous-gate.spec.ts`

**Steps:**
  1. In a fresh context, add one package using the explicit Add to Cart control and open /labs/cart.
    - expect: The hydrated lab cart shows the selected package, collection city, and Add Address/Continue path.
  2. Click Continue without entering an address or account details.
    - expect: A sign-in panel appears requesting a mobile number or email and offering Send OTP; no booking is confirmed.
  3. Leave the phone/email field blank and do not request an OTP or enter real personal data.
    - expect: No booking is submitted and no confirmation is shown; the anonymous user remains at the verification gate.

### 3. Doctor Consultation

**Seed:** `tests/seed.spec.ts`

#### 3.1. Public doctor consultation information and external enrollment handoff

**File:** `tests/doctors/consultation-public-info.spec.ts`

**Steps:**
  1. In a fresh anonymous context, navigate to /online-doctor-consultation.
    - expect: The public consultation landing page loads without authentication and presents online consultation information, starting price, response-time messaging, and consultation benefits.
  2. Inspect the enrollment call to action without completing enrollment.
    - expect: The Join Now action points to the external 1mgdoctors.com registration site, as observed.
    - expect: The test records the external handoff and does not submit personal or health information.

#### 3.2. Doctor consultation FAQ interaction

**File:** `tests/doctors/consultation-faq.spec.ts`

**Steps:**
  1. Open /online-doctor-consultation and locate the visible FAQ accordion items.
    - expect: The consultation FAQ questions are available to anonymous visitors.
  2. Expand one question, such as “Who are the consulting doctors?” or “Is my consultation private with my doctor?”.
    - expect: The selected item expands and reveals its answer; the page remains usable and the FAQ state is not blocked by a login prompt.
