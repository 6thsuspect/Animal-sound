Release signing
===============

No release/upload keystore is included in this repository. Debug builds are signed automatically for local testing, but are not suitable for Google Play distribution.

Before publishing, create and securely back up your own upload key, configure Gradle signing with local environment variables or an untracked properties file, and never commit the private key or its passwords.
