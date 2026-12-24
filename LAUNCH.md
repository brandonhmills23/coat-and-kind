# Going live

## Connect the domain
Do these in order. Don't start until the domain is bought: once the domain is set, the github.io address may send visitors to it.

1. Run `tools/switch-domain.sh coatandkind.com`, then commit and publish to `main`. This adds the `CNAME` file, updates the share links and lets search engines in.
2. In the repository, open Settings > Pages and check that the custom domain reads `coatandkind.com`.
3. At the domain registrar, remove any parking records on `@` and `www`, then add:

   | Type | Host | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | brandonhmills23.github.io |

   Leave MX and TXT records alone. Those run email.
4. Back in Settings > Pages, tick **Enforce HTTPS** when it becomes available. DNS and the certificate can each take up to 24 hours.

Source: [GitHub's custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Connect the email list
1. Create an embedded form in the email service, with a text field for the breed.
2. Copy the form's `action` address into `signup.action` in `config.js`, and check that `breedField` matches the field's name.
3. Publish, sign up with a real address, and confirm it lands in the list.

Until then the site shows "The email list opens soon" and no email box. To see the form in test mode, add `?preview=signup` to the page address.

## Go back to the old site
The version before this one is commit `eef7285`. Reverting the pull request that added this file brings it back.
