"""Run with: python3 -m unittest discover -s e2e -p 'test_*.py'."""
import unittest
from urllib.parse import parse_qs, urlparse
from playwright.sync_api import sync_playwright


class HomepageAppointmentTest(unittest.TestCase):
    def test_homepage_appointment_and_other_pages_are_isolated(self):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            page = browser.new_page()
            ids = []

            def capture(request):
                if "/functions/v1/acuity-" in request.url:
                    value = parse_qs(urlparse(request.url).query).get("appointmentTypeID")
                    if value:
                        ids.append(value[0])

            page.on("request", capture)
            page.goto("http://localhost:8080/", wait_until="domcontentloaded")
            page.wait_for_timeout(1500)
            self.assertIn("100387645", ids)
            self.assertEqual(set(ids), {"100387645"})
            ids.clear()
            page.get_by_role("button", name="Book Now", exact=True).first.click()
            page.wait_for_url("**/book/homepage")
            page.reload(wait_until="domcontentloaded")
            page.wait_for_timeout(1500)
            self.assertIn("100387645", ids)
            self.assertEqual(set(ids), {"100387645"})
            page.get_by_role("button", name="Back to Non Surgical Face Lift Treatment").click()
            page.wait_for_url("http://localhost:8080/")

            for path, expected in [
                ("/facelift", "101037476"),
                ("/book/facelift", "101037476"),
                ("/faceliftv2", "101150711"),
                ("/book/faceliftv2", "101150711"),
                ("/triple-lift", "101411119"),
                ("/book/triple-lift", "101411119"),
                ("/led", "91278961"),
                ("/led-cryo", "91470109"),
                ("/body-sculpting", "91470424"),
                ("/carbon-peeling", "91470530"),
            ]:
                with self.subTest(path=path):
                    ids.clear()
                    page.goto("http://localhost:8080" + path, wait_until="domcontentloaded")
                    page.wait_for_timeout(1500)
                    self.assertIn(expected, ids)
                    self.assertEqual(set(ids), {expected})
            browser.close()