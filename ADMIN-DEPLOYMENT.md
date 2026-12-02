# Separate admin deployment

The storefront and admin use the same Cloud content. Admin permissions remain enforced by server session verification and database policies.

- Storefront deployment: leave `VITE_ADMIN_ONLY` unset; use `aryanmotors.in`.
- Separate admin deployment: deploy the same TanStack Start source with `VITE_ADMIN_ONLY=true`; use `admin.aryanmotors.in`. The root opens the admin sign-in page, with no dealership navigation or footer.
- Each deployment must have the generated public Cloud configuration and the same Cloud server runtime configuration. Do not copy private credentials into browser configuration.
- The verified `adminaryanmotors@gmail.com` account is the approved administrator. Create that account through the admin page and confirm its email.
- Both domains need hosting, DNS verification, and publishing. Adding the domains to a single storefront deployment does not create separate admin hosting.
- Photo URLs can be edited now. File uploads require public storage to be allowed in workspace Settings → Privacy & Security.
- The gallery is manually curated. Automatic Instagram updates require an Instagram media integration; demo product images are not actual Instagram posts.
