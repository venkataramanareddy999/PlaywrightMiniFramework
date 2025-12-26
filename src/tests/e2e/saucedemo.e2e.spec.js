const { test, expect } = require("../../fixtures/testFixture");
const { UserProvider } = require("../../data/userProvider");

test("Standard user completes checkout", async ({
  loginPage,
  productsPage,
  cartPage,
  checkoutPage,
}) => {
  const user = UserProvider.getUserByRole("standard");

  await loginPage.login(user);
  await productsPage.addProduct();
  await productsPage.goToCart();
  await cartPage.checkout();
  await checkoutPage.fillDetails({
    firstName: "Auto",
    lastName: "User",
    postalCode: "12345",
  });
  await checkoutPage.finish();

  expect(await checkoutPage.isSuccess()).toBeTruthy();
});

test("Locked user cannot login", async ({ loginPage }) => {
  const user = UserProvider.getUserByRole("locked");
  await loginPage.login(user);
  expect(await loginPage.getError()).toContain("locked");
});
