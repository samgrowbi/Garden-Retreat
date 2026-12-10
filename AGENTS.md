# Architecture rules

- Keep homepage-specific appointment settings in a separate treatment configuration and booking destination so changes to the homepage do not alter named treatment pages or quiz bookings.
- Give each duplicated landing page its own treatment configuration file that spreads the source treatment and overrides only what differs, so renaming or re-pointing one page never changes its source page.
