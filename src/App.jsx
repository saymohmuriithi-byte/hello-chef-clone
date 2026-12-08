import "./App.css";
function App() {
  return (
    <div>
      <div className="page1">
        <div className="navbar">
          <ul className="list">
            <li>Our plan</li>
            <li>wekly menu</li>
            <li>how it works</li>
            <button
              style={{
                backgroundColor: "rgb(233, 197, 197)",
                border: "1px solid orangered",
                color: "orangered",
                width: "10%",
              }}
            >
              {" "}
              log in
            </button>
            <button>choose your plan</button>
          </ul>
        </div>

        <div className="container">
          <div className="left">
            <h1>Eat Better With</h1>
            <img src="/images/WhatsApp HELLO CHEF.jpeg" alt="logo" />
            <p>
              Discover delicious home-cooked meals without <br /> the hassle of
              shopping and planning.
            </p>
            <button>start eating better</button>
            <h2>
              {" "}
              <span style={{ fontWeight: 800 }}>Risk-Free:</span>Skip weeks or
              cancel anytime
            </h2>
          </div>

          <div className="right">
            <video
              src="/videos/Hello chef.mp4"
              autoplay="autoplay"
              loop="loop"
            ></video>
          </div>
        </div>
      </div>

      <div className="page2">
        <h1>what different about Hello Chef</h1>

        <div className="images">
          <div className="image1">
            <img src="/images/quality-ingredients-desktop.webp" alt="logo" />
            <h2>Fresh, Quality Ingredients </h2>
            <p>
              From premium suppliers. Fresh produce and <br /> meats prepared{" "}
              <br /> daily.
            </p>
          </div>

          <div className="image2">
            <img src="/images/family-friendly-food-desktop.webp" alt="logo" />
            <h2>Delicious Meals for all</h2>
            <p>
              Loved by families and fussy eaters. Meals for <br /> all
              occasions.
            </p>
          </div>

          <div className="image3">
            <img src="/images/recipe-variety-desktop.webp" alt="logo" />
            <h2>Recipe & Cuisine Variety </h2>
            <p>
              39 weekly recipes, 25+ cuisines — for
              <br /> endless variety and <br /> choice.
            </p>
          </div>

          <div className="image4">
            <img src="/images/big-taste-desktop.webp" alt="logo" />
            <h2>Express Recipes </h2>
            <p>
              With pre-prepped ingredients,dinner is ready <br /> in just 20
              minutes.
            </p>
          </div>
        </div>
      </div>

      <div className="page3">
        <div className="kitchen">
          <img src="/images/how-it-works.webp" alt="logo" />
        </div>

        <div className="works">
          <h4 className="hello">How it works</h4>
          <p className="chef">
            Hello Chef delivers fresh, pre-portioned ingredients and
            easy-to-cook recipes to your doorstep, so you can cook <br />
            delicious meals at home without the hassle of planning and grocery
            shopping.
          </p>

          <h4 className="select">Select your preferences</h4>
          <p className="number">
            1.Choose number of people to cook for and number of recipes.
          </p>
          <h4 className="pick">Pick your recipes</h4>
          <p className="choose">
            {" "}
            2.Choose from a menu of new recipes every week.
          </p>

          <h4 className="receive">Receive fresh ingredients for the week</h4>
          <p className="enjoy">
            3.Enjoy cooking with easy-to-follow instructions
          </p>
          <button>Start Eating Better</button>
        </div>
      </div>

      <div className="page4">
        <h2>Our Weekly Menu</h2>
        <p>
          Whatever you're craving — quick, healthy, comforting or adventurous —
          our menu makes it easy to eat better, every day.
        </p>
        <button>Browse this week's menu </button>

        <div className="photos">
          <div className="images5">
            <img src="/images/family-friendly-desktop.webp" alt="logo" />
          </div>
          <div className="images6">
            <img src="/images/quick-easy-desktop.webp" alt="logo" />
          </div>
          <div className="images7">
            <img
              src="/images/WhatsApp Image 2026-04-15 at 12.00.55 (2).jpeg"
              alt="logo"
            />
          </div>
          <div className="images8">
            <img
              src="/images/WhatsApp Image 2026-04-15 at 12.00.55 (3).jpeg"
              alt="logo"
            />
          </div>
        </div>
      </div>

      <div className="main">
        <h1>6 milion + meals</h1>
        <p>served to happy customers and counting</p>
        <h2>4.8 rating of 497 reviews</h2>

        <div className="buttons">
          <button>ingredients</button>
          <button>recipe</button>
          <button>quality</button>
          <button>service</button>
          <button>dishes</button>
          <button>food</button>
          <button>taste</button>
          <button>meals</button>
          <button>delivery</button>
          <button>concept</button>
        </div>

        <div className="reviews">
          <div className="one">
            <h1>what our customers say</h1>
            <p>
              Lorem ipsum dolor sit amet, <br /> consectetur adipisicing elit.{" "}
              <br />
              Ullam officia suscipit quidem unde fuga sit, <br /> corporis
              provident minima optio cum ab, <br />
              numquam soluta necessitatibus voluptatibus velit itaque
              repudiandae <br />
              eaque vero!
            </p>
          </div>

          <div className="two">
            <p>
              we've been using hello chef for around 5 years. Their meals are so
              varied, so easy to cook.Always happy to help,to improve and to
              make sure that you enjoy the experience - which we do !
            </p>
          </div>

          <div className="three">
            <p>
              just getting on hello chef has been life saving for our busy life,
              i am not confuse with what to cook and very happy with the quality
              that we are receiving{" "}
            </p>
          </div>

          <div className="four">
            <p>
              love this brand, and how it transformed my lifestyle - i eat
              healthier now, home cooked meals, i ave hours of shopping and
              prepping and thinking[ the mental loa drop is real!] and i still
              get to feed my family from my own hands... also the cooking proces
              is enjoyable :] so may great options, so many categories to pick
              from!
            </p>
          </div>
        </div>
      </div>

      <div className="page6">
        <h2>Your questioned answered</h2>
        <button>General</button>
        <button>Ingredients</button>
        <button>Deliveries</button>
        <button>Menu</button>
        <summary>
          <details>
            <h3>what do i receive for meal- kit?</h3>
            <p>
              Each week, your Hello Chef meal kit arrives in our iconic box,
              packed with everything you need to prepare delicious, home-cooked
              meals with ease: Pre-portioned, fresh ingredients: All ingredients
              are measured, pre-portioned, and packed by recipe to ensure
              maximum freshness and minimal food waste. You'll have everything
              you need to make your meals—just keep a few kitchen staples on
              hand like cooking oil, salt, and pepper. Easy-to-follow recipe
              cards: Each recipe comes with a printed step-by-step card,
              complete with an ingredient list and nutritional information to
              guide you through the cooking process confidently. A Hello Chef
              apron: Cook in style! Your first box includes a complimentary
              premium Hello Chef apron to get you started in the kitchen.
            </p>

            <h3>How do i choose the right box for my dietary needs?</h3>
            <p>
              Hello Chef offers customizable meal kits designed to fit your
              lifestyle and needs. Here's how it works: Choose the number of
              people you're cooking for: We offer options for 2, 3, or 4 people.
              If you're cooking just for yourself, you can select the 2-person
              box and enjoy leftovers for lunch the next day. Pick how many
              recipes you'd like per week: Choose to cook 3, 4, or 5 recipes
              each week—whatever works best for your schedule. Tailor your menu
              to your preferences: Use our filters to select recipes that match
              your lifestyle—whether you're looking for family-friendly meals,
              quick dinners, low-calorie, low-carb, pescatarian, vegan, or
              vegetarian options. You can adjust your selections at any time, so
              your box always suits your needs—even as they change week to week.
            </p>
            <h3>How is hello chef different?</h3>
            <p>
              At Hello Chef, we pride ourselves on being known for our
              commitment to quality and great food, encouraging customers to
              join our ethos of eating better meals at home. Compared to other
              services, Hello Chef stands out for: Ingredient Quality and
              Freshness: We source premium, fresh ingredients—including locally
              raised, cage-free chicken, ethically farmed beef and lamb from
              Australia and New Zealand, and organic eggs. Our vegetables and
              herbs are delivered fresh daily and sourced locally whenever
              possible, ensuring both quality and sustainability. Great Recipe
              Variety: We offer 39 recipes that change every week, covering over
              25 international cuisines. This means there's always something
              exciting, diverse, and delicious to suit everyone's tastes and
              dietary needs. Food That Suits the Whole Family: Designed with
              families in mind, our menu includes kid-friendly recipes,
              comforting staples, and meals even the pickiest eaters will enjoy.
              We also include tips to get kids involved in cooking! Plus, you
              can now add a variety of delicious extras to your box—from
              breakfasts and desserts to kids' lunchboxes, burger kits, and BBQ
              boxes. Express Recipes- Short on time? Our Express recipes come
              with pre-prepped ingredients so you can skip the chopping and get
              a delicious, home-cooked dinner on the table in just 20 minutes.
              These features make Hello Chef the most-used meal kit service for
              home-cooked meals in the UAE.
            </p>
            <h3>Is this a subscription service?</h3>
            <p>
              Yes, Hello Chef operates as a subscription service—but it's
              designed with maximum flexibility in mind: No long-term
              commitment: We're confident you'll love the quality and value
              Hello Chef offers. But if it's not for you, you can cancel your
              subscription at any time, free of charge. Skip weeks anytime: Not
              cooking this week? No problem. You can skip a delivery for any
              week—or up to 4 weeks in advance—directly from your account.
              Manage your plan easily: Adjust your delivery day, change your box
              size, skip weeks, or even pause your subscription if you need a
              longer break—all in just a few clicks from your account settings.
              Auto-renewal: As part of the subscription, your order renews
              weekly unless you make changes before the cutoff time—12 noon, 4
              days before your delivery day. This flexible approach gives you
              full control over your meal planning—without locking you into a
              contract.
            </p>
            <h3>How much does Hello Chef cost?</h3>
            <p>
              At Hello Chef, we offer delicious meal plans starting from just
              AED 35 per serving—giving you great value without compromising on
              quality. The total cost of your box depends on how many recipes
              you choose each week and how many people you're cooking for. You
              can mix and match between 3 to 5 recipes per week, serving 2 to 4
              people. The more servings you select, the better the value per
              meal. Explore the plan that best suits your needs at
              hellochef.me/our-plans.
            </p>
          </details>
        </summary>
      </div>

      <div className="scan">
        <div className="more">
          <h4>Got more questions</h4>
          <p>scan your QR code from your phone to chat with us</p>
          <h5>Chat with us.We respond within 2 mins. </h5>
        </div>
      </div>

      <div className="page7">
        <div className="eat">
          <h1>
            {" "}
<span style={{ color: "rgb(201, 13, 13)" }}>start eating better</span>          </h1>
          <p>Risk-Free: Skip weeks or Cancel </p>
          <p>100% satisfaction guarantee, or we make it right</p>
          <button>Get Cooking</button>
        </div>

        <div className="picture">
          <img src="/images/family-food-together.webp" alt="logo" />
        </div>
      </div>
      <div className="picha">
        <img src="/images/seeds-footer.90bdd06.png" alt="logo" />
      </div>

      <div className="last">
        <img src="/images/WhatsApp HELLO CHEF.jpeg" alt="logo" />

        <div className="about">
          <div className="center">
            <h5>About us</h5>
            <p>Our Plans</p>
            <p>How it works</p>
            <p>Sutainanbilty</p>
            <p>B Corp</p>
            <p>Help Center</p>
          </div>

          <div className="with">
            <h5>Work with us</h5>
            <p>Careers</p>
            <p>Affiliate Program</p>
          </div>

          <div className="contact">
            <h5>Contact us</h5>
            <p>hello@hellochef.me</p>
            <p>04 825 44 oo</p>
          </div>
        </div>

        <div className="copyright">
          <p>© Copyright 2026 .Hello Chef All rights reserved</p>
          <p>Public Policies & Statements</p>
        </div>
      </div>
    </div>
  );
}

export default App;
