# INFORMATION WEB SECURITY
## Research on 10 Major Cyberattacks (2025–2026) and Practical Security Testing

**Project Name:** Agricultural Marketplace Frontend  
**Subject:** Information Web Security  
**Student Name:** Hanzala Sirat && Sohrab Ebrahimi  

---

# PART ONE: INTRODUCTION

## 1. Introduction

Cybersecurity is one of the most important aspects of modern information technology. Today, almost every organization, business, educational institution, and online marketplace depends on computer systems, websites, databases, and internet services.

As technology continues to develop, cyberattacks are becoming more sophisticated and dangerous. Hackers use different techniques to gain unauthorized access to systems, steal confidential information, damage websites, disrupt services, and exploit software vulnerabilities.

Web security focuses on protecting websites, web applications, servers, databases, and users from these threats.

The purpose of this research is to study ten significant cybersecurity incidents reported between 2025 and 2026, understand how these attacks work, identify their security weaknesses, and learn how organizations can prevent similar incidents.

In addition, three security vulnerabilities will be investigated practically using the Agricultural Marketplace Frontend project.

## 2. Objectives of the Research

The main objectives of this research are:

1. To understand major cyberattacks reported during 2025 and 2026.
2. To learn how different hacking techniques work.
3. To understand common web application vulnerabilities.
4. To study the security impact of cyberattacks on organizations.
5. To learn methods of preventing cyberattacks.
6. To identify security vulnerabilities in the Agricultural Marketplace project.
7. To perform practical security testing in a controlled laboratory environment.
8. To implement security improvements and evaluate the results.

---

# PART TWO: RESEARCH ON 10 MAJOR CYBERATTACKS

# 1. Marks & Spencer (M&S) Cyberattack – 2025

**Attack Name:** Marks & Spencer Cyberattack  
**Year:** 2025  
**Attack Type:** Social Engineering, Cyber Intrusion, and Ransomware-related Activity  
**Target:** Marks & Spencer (M&S), United Kingdom

## 1.1 What Is This Attack?

Marks & Spencer is one of the largest retail companies in the United Kingdom.

In April 2025, the company experienced a major cyberattack that disrupted several business operations, including online orders and retail services.

The incident demonstrated how cybercriminals can target large organizations through weaknesses in identity verification, employee support processes, and access management.

Social engineering was an important part of the reported attack activity.

## 1.2 How Does This Type of Attack Work?

Social engineering is a hacking technique in which attackers manipulate people instead of directly attacking computer systems.

The attacker attempts to convince an employee to provide sensitive information or grant unauthorized access.

A typical social engineering scenario works as follows:

1. The attacker collects publicly available information about an employee.
2. The attacker pretends to be an authorized employee or technical support representative.
3. The attacker contacts the organization's IT support department.
4. The attacker attempts to convince support staff to reset an account or change authentication settings.
5. If identity verification is weak, unauthorized access may be obtained.
6. The attacker may then attempt to access other internal systems.

These steps describe a common attack pattern and should not be interpreted as a confirmed reconstruction of every stage of the M&S incident.

## 1.3 What Is Ransomware?

Ransomware is malicious software designed to encrypt files, disrupt systems, or steal sensitive information.

Attackers may demand money in exchange for restoring access or preventing the publication of stolen information.

Typical ransomware activities include:

- Initial access to a system.
- Moving through internal networks.
- Identifying valuable information.
- Encrypting or stealing data.
- Demanding ransom payments.

## 1.4 Security Impact

The M&S incident caused significant disruption to business operations.

Its effects included:

- Disruption of online shopping services.
- Problems with retail operations.
- Potential exposure of customer information.
- Financial losses.
- Damage to customer confidence.

The company estimated an initial financial impact of approximately £300 million on operating profit for its financial year.

## 1.5 Prevention Methods

Organizations can reduce the risk of similar attacks by:

1. Implementing Multi-Factor Authentication (MFA).
2. Training employees to recognize social engineering.
3. Strengthening identity verification procedures.
4. Restricting access to sensitive systems.
5. Maintaining secure offline backups.
6. Monitoring suspicious login activities.
7. Implementing incident response procedures.

## 1.6 Relevance to Agricultural Marketplace

In the Agricultural Marketplace project, there may be three types of users:

- Administrator
- Seller
- Customer

If an attacker gains access to an administrator account through weak authentication or account recovery procedures, the attacker could potentially modify products, user accounts, and orders.

Therefore, authentication, password recovery, session management, and administrator permissions should be carefully reviewed.

---

# 2. Jaguar Land Rover (JLR) Cyberattack – 2025

**Attack Name:** Jaguar Land Rover Cyber Incident  
**Year:** 2025  
**Attack Type:** Cyberattack and Operational Disruption  
**Target:** Jaguar Land Rover Automotive Company

## 2.1 What Is This Attack?

Jaguar Land Rover is an international automotive manufacturer.

In 2025, the company experienced a serious cyber incident that disrupted its production and business operations.

The incident demonstrated that cyberattacks can affect more than computers and websites. They can also interrupt manufacturing operations, supply chains, and relationships with suppliers.

## 2.2 How Does a Supply Chain Attack Work?

A Supply Chain Attack occurs when attackers target an organization's suppliers, software providers, service providers, or other trusted partners.

Many companies depend on external organizations to operate their systems.

For example, an automotive company may depend on:

1. Inventory management software.
2. Manufacturing systems.
3. Supplier management platforms.
4. Financial systems.
5. Online ordering services.

If one important part of this ecosystem becomes compromised, other connected systems may also be affected.

The exact initial entry method in the JLR incident was not fully established in public reporting, so a specific technique should not be presented as confirmed.

## 2.3 Difference Between a Normal Attack and a Supply Chain Attack

In a normal cyberattack, the attacker directly targets the organization.

In a supply chain attack, the attacker may first compromise a trusted third-party service or software component.

The attacker then attempts to use that trusted relationship to reach the main organization.

## 2.4 Security Impact

The JLR incident demonstrated the potential consequences of major operational disruption.

Possible consequences include:

- Production interruptions.
- Delayed deliveries.
- Supplier disruption.
- Financial losses.
- Reduced customer confidence.

## 2.5 Prevention Methods

Organizations should:

1. Evaluate the security of third-party providers.
2. Limit external service permissions.
3. Monitor API connections.
4. Verify software integrity.
5. Maintain reliable backups.
6. Separate critical systems into different network segments.
7. Regularly assess third-party security risks.

## 2.6 Relevance to Agricultural Marketplace

The Agricultural Marketplace frontend may depend on several external JavaScript libraries and packages.

For example:

- React
- Axios
- React Router
- Authentication libraries
- UI component libraries

If one of these dependencies contains a vulnerability or malicious code, the entire application may become exposed.

Therefore, software dependencies must be checked regularly.

---

# 3. Collins Aerospace Cyber Incident – 2025

**Attack Name:** Collins Aerospace Cyber Incident  
**Year:** 2025  
**Attack Type:** Cyber Incident Affecting Third-Party Airport Systems  
**Target:** Airport Check-in and Boarding Systems

## 3.1 What Is This Attack?

Collins Aerospace provides technology and services to the aviation industry.

In September 2025, a cyber incident affected software systems used for passenger check-in and boarding at several European airports.

The incident caused operational disruption and demonstrated the importance of availability in critical computer systems.

## 3.2 How Does This Type of Attack Work?

This incident is useful for understanding the Availability principle of cybersecurity.

The CIA Triad is a fundamental security model consisting of three principles:

**1. Confidentiality**

Confidentiality means protecting information from unauthorized access.

For example, private customer information should only be accessible to authorized users.

**2. Integrity**

Integrity means protecting information from unauthorized modification.

For example, an attacker should not be able to change an order's price or payment status.

**3. Availability**

Availability means ensuring that systems and information remain accessible when needed.

For example, customers should be able to access a marketplace and place orders whenever the service is available.

## 3.3 How Can a Service Disruption Affect Users?

If an airport check-in system becomes unavailable:

1. Passenger information may not be processed normally.
2. Boarding passes may become difficult to issue.
3. Employees may need to use alternative procedures.
4. Passenger queues may increase.
5. Flights may experience delays.

These points describe the operational effects of a service outage, not the confirmed technical sequence of the incident.

## 3.4 Prevention Methods

Organizations can improve availability by:

- Maintaining backup systems.
- Implementing failover services.
- Monitoring critical applications.
- Separating important network systems.
- Creating disaster recovery plans.
- Testing emergency procedures.
- Reducing unnecessary dependence on a single external service.

## 3.5 Relevance to Agricultural Marketplace

If the Agricultural Marketplace API becomes unavailable, customers may be unable to:

- View products.
- Search for products.
- Place orders.
- Check order status.

The frontend should handle these situations properly.

We should test:

- API timeout handling.
- Error messages.
- Duplicate order prevention.
- Loading states.
- Recovery after temporary service failures.

---

# 4. Salesloft Drift and Salesforce Cyberattack – 2025

**Attack Name:** Salesloft Drift Data Theft  
**Year:** 2025  
**Attack Type:** OAuth Token Theft and Third-Party Compromise  
**Target:** Salesforce-connected organizations

## 4.1 What Is This Attack?

Salesloft is a software platform that provides sales engagement services.

Its Drift product was connected to Salesforce, a customer relationship management platform.

In 2025, attackers obtained OAuth authentication tokens associated with the compromised environment and used them to access information belonging to some organizations.

This incident demonstrated the importance of protecting authentication tokens and third-party application integrations.

## 4.2 What Is OAuth?

OAuth is an authorization framework that allows applications to access resources from another application without directly sharing the user's password.

For example:

1. A user has a Salesforce account.
2. The user connects another application to Salesforce.
3. Salesforce asks the user to authorize the connection.
4. Salesforce issues an access token.
5. The connected application uses that token to access permitted information.

## 4.3 How Does an Access Token Work?

An access token is a digital credential that allows an application to access specific resources.

For example:

GET /api/customers

Authorization: Bearer ACCESS_TOKEN

If an attacker obtains a valid token, the attacker may be able to access resources within that token's permissions.

A refresh token can also be used to obtain new access tokens and must therefore be protected carefully.

## 4.4 How Did the Attack Work?

According to public security reporting:

1. Attackers compromised the environment associated with Drift.
2. They obtained OAuth tokens.
3. They used those tokens to access connected customer environments.
4. They extracted information from affected organizations.
5. They also searched for additional sensitive credentials and secrets.

## 4.5 Prevention Methods

Organizations should:

- Store authentication tokens securely.
- Limit OAuth scopes.
- Revoke suspicious tokens immediately.
- Rotate credentials when necessary.
- Monitor third-party application activity.
- Protect refresh tokens.
- Review connected applications regularly.

## 4.6 Relevance to Agricultural Marketplace

If the Agricultural Marketplace uses external services for authentication, payments, or other integrations, we must review:

- Where access tokens are stored.
- Whether tokens are protected.
- Whether token permissions are limited.
- Whether sessions are invalidated after logout.
- Whether unauthorized applications can access user information.

---

# 5. Conduent Data Breach – 2025

**Attack Name:** Conduent Data Breach  
**Year:** 2025  
**Attack Type:** Ransomware-related Incident and Data Breach  
**Target:** Personal and Organizational Information

## 5.1 What Is This Attack?

Conduent is a business services company that processes information and provides services to different organizations.

The company experienced a cybersecurity incident that resulted in the exposure of personal information belonging to a large number of individuals.

The incident began in 2024, while significant disclosure and reporting occurred during 2025 and afterward.

It became an important example of the risks associated with storing and processing large quantities of personal information.

## 5.2 What Is a Data Breach?

A Data Breach occurs when confidential information is accessed, copied, exposed, or stolen without authorization.

Examples of sensitive information include:

- Full names.
- Email addresses.
- Phone numbers.
- Residential addresses.
- Financial information.
- Personal records.

## 5.3 How Does a Data Breach Work?

A typical data breach may involve the following stages:

1. The attacker identifies a weakness in a system.
2. The attacker obtains unauthorized access.
3. The attacker identifies valuable databases or files.
4. The attacker collects sensitive information.
5. The attacker transfers information outside the organization.
6. The stolen data may be published, sold, or used for extortion.

These are general stages and do not establish the exact technical method used in every part of the Conduent incident.

## 5.4 Security Impact

Data breaches can have serious consequences:

- Identity theft.
- Financial fraud.
- Privacy violations.
- Legal consequences.
- Loss of customer confidence.
- Financial and reputational damage.

## 5.5 Prevention Methods

Organizations should:

1. Encrypt sensitive information.
2. Restrict database permissions.
3. Implement MFA.
4. Monitor unusual database activity.
5. Maintain secure backups.
6. Avoid collecting unnecessary personal information.
7. Conduct regular security assessments.

## 5.6 Relevance to Agricultural Marketplace

The marketplace may store:

- Seller names.
- Customer names.
- Phone numbers.
- Addresses.
- Order histories.
- Account information.

Not every user should be able to access all this information.

For example, a customer should not be able to access another customer's private orders.

Therefore, database security and access control are essential.

---

# 6. Stryker Corporation Cyberattack – 2026

**Attack Name:** Stryker Cyberattack  
**Year:** 2026  
**Attack Type:** Destructive Cyberattack and Account Compromise  
**Target:** Stryker's Internal Microsoft Environment

## 6.1 What Is This Attack?

Stryker is an international medical technology company.

In March 2026, the company experienced a significant cyberattack that disrupted its internal Microsoft environment.

The incident affected business operations, including order processing, manufacturing, and product distribution.

The incident is particularly important because it demonstrated how an attack on corporate IT systems can affect real-world operations.

## 6.2 How Does This Type of Attack Work?

The incident is relevant to understanding account compromise and destructive cyberattacks.

A general organizational attack may involve:

1. Obtaining unauthorized access to an account.
2. Accessing internal organizational systems.
3. Abusing account permissions.
4. Disrupting access to important services.
5. Affecting normal business operations.

These steps explain a general attack model and are not a confirmed reconstruction of the Stryker incident.

## 6.3 Why Is This Attack Dangerous?

Organizations often depend on centralized digital services.

If employees cannot access their accounts and applications:

- Orders may not be processed.
- Business information may become unavailable.
- Manufacturing operations may be interrupted.
- Deliveries may be delayed.
- Customers may experience service disruptions.

## 6.4 Prevention Methods

- Implement Multi-Factor Authentication.
- Separate administrator accounts from normal accounts.
- Monitor unusual login activities.
- Apply least-privilege access.
- Maintain offline backups.
- Develop incident response plans.
- Test disaster recovery procedures.

## 6.5 Relevance to Agricultural Marketplace

We should examine what happens if an administrator account is compromised.

For example:

- Can an administrator delete all users?
- Can a seller modify another seller's products?
- Are old sessions invalidated after a password change?
- Are administrative actions recorded in security logs?

These questions are related to Role-Based Access Control and Session Management.

---

# 7. Canvas / Instructure Cybersecurity Incident – 2026

**Attack Name:** Canvas Cybersecurity Incident  
**Year:** 2026  
**Attack Type:** Unauthorized Access, Data Breach, and Website Defacement  
**Target:** Canvas Learning Management System

## 7.1 What Is This Attack?

Canvas is an online Learning Management System used by educational institutions.

In April and May 2026, Instructure, the company behind Canvas, reported unauthorized access to parts of its systems.

The exposed information included certain user and educational records, such as names, email addresses, course-related information, and some messages.

The incident also involved changes to some user-facing pages.

## 7.2 How Does This Attack Work?

This incident is useful for understanding two important security concepts.

**A. Unauthorized Access**

Unauthorized access means accessing a computer system, account, or information without permission.

**B. Website Defacement**

Website defacement occurs when an attacker changes the content or appearance of a website without authorization.

For example, an attacker may modify a website's homepage to display an unauthorized message.

## 7.3 What Is Broken Access Control?

Broken Access Control is a web security vulnerability that occurs when an application does not correctly enforce user permissions.

For example:

- Teachers should access information related to their courses.
- Students should access only permitted educational records.
- Administrators should have authorized management permissions.

If a student can access another student's private information, the application may have a broken access control vulnerability.

## 7.4 Prevention Methods

- Implement Role-Based Access Control.
- Enforce permissions on the server.
- Validate ownership of requested resources.
- Secure user sessions.
- Monitor user activity.
- Restrict administrative access.
- Perform regular security testing.

## 7.5 Relevance to Agricultural Marketplace

Our marketplace may have three main user roles:

| User Role | Authorized Permissions |
|---|---|
| Administrator | Manage the entire platform |
| Seller | Manage their own products |
| Customer | Browse products and manage their own orders |

If one customer can access another customer's private order, the application may have an IDOR or Broken Access Control vulnerability.

This will be investigated in our second practical security test.

---

# 8. Cisco Catalyst SD-WAN Authentication Bypass – 2026

**Attack Name:** Cisco SD-WAN Authentication Bypass  
**Year:** 2026  
**Vulnerability:** CVE-2026-20127  
**Attack Type:** Zero-Day and Authentication Bypass

## 8.1 What Is This Vulnerability?

Cisco Catalyst SD-WAN is a technology used by organizations to manage wide-area networks.

In February 2026, security agencies reported exploitation of an authentication vulnerability affecting certain Cisco Catalyst SD-WAN environments.

The vulnerability was identified as CVE-2026-20127.

## 8.2 What Is Authentication Bypass?

Authentication is the process of verifying the identity of a user or system.

For example, when a user logs in, the application checks:

- Username.
- Password.
- Authentication status.
- Account permissions.

Authentication Bypass occurs when an attacker exploits a weakness that allows access without completing the required authentication process.

## 8.3 How Does This Attack Work?

A general authentication bypass scenario works as follows:

1. The attacker identifies an authentication weakness.
2. The attacker sends specially constructed requests.
3. The application incorrectly processes the authentication request.
4. Unauthorized access may be granted.
5. The attacker may attempt to gain additional privileges.

In the Cisco incident, security agencies reported unauthorized access and attempts to establish persistent privileged access.

## 8.4 What Is a Zero-Day Vulnerability?

A Zero-Day vulnerability is a software weakness that is exploited before an effective security fix is available or before affected users have had a reasonable opportunity to apply it.

Zero-day vulnerabilities can be particularly dangerous because organizations may not know how to defend against them immediately.

## 8.5 Prevention Methods

- Apply official security patches.
- Restrict access to administrative interfaces.
- Enable MFA.
- Monitor authentication logs.
- Use network firewalls.
- Review privileged accounts.
- Disable unnecessary services.

## 8.6 Relevance to Agricultural Marketplace

If our marketplace has an administrator dashboard, we must ensure that administrator pages are protected by server-side authorization.

Simply hiding administrator buttons in the frontend is not sufficient.

The backend must independently verify that the current user has administrator permissions.

---

# 9. Fortinet FortiClient EMS Vulnerability – 2026

**Vulnerability Name:** FortiClient EMS Security Vulnerability  
**Year:** 2026  
**CVE:** CVE-2026-35616  
**Attack Type:** Improper Access Control and Unauthorized Code Execution  
**Reported Severity:** CVSS 9.8

## 9.1 What Is This Vulnerability?

FortiClient EMS is a management platform provided by Fortinet.

It is used by organizations to manage and monitor enterprise devices.

In April 2026, a serious security vulnerability was reported in certain FortiClient EMS versions.

The vulnerability could allow unauthorized command or code execution under affected conditions.

## 9.2 What Is Remote Code Execution?

Remote Code Execution (RCE) is a security vulnerability that allows an attacker to execute commands or code on a remote system.

For example, a web application receives requests from users.

If the application processes certain inputs insecurely, an attacker may be able to cause unintended commands to execute on the server.

## 9.3 How Can Remote Code Execution Vulnerabilities Occur?

Common causes include:

- Improper input validation.
- Unsafe command execution.
- Incorrect access control.
- Insecure API implementation.
- Improper handling of user-supplied data.

However, these are general causes of RCE vulnerabilities and should not all be considered confirmed causes of the FortiClient vulnerability.

## 9.4 Security Impact

Successful remote code execution may allow attackers to:

- Access server information.
- Modify system settings.
- Disrupt services.
- Execute unauthorized operations.
- Attempt to gain additional access.

## 9.5 Prevention Methods

- Install official security updates.
- Restrict network access.
- Validate user inputs.
- Use least-privilege permissions.
- Monitor server logs.
- Review API security.
- Conduct regular vulnerability assessments.

## 9.6 Relevance to Agricultural Marketplace

The backend of our marketplace may receive many types of user input.

We should examine:

- Whether API inputs are validated.
- Whether server-side operations are protected.
- Whether uploaded files are checked.
- Whether error messages expose sensitive information.
- Whether unauthorized commands can be executed.

---

# 10. Optimizely Web Experimentation Cyberattack – 2026

**Attack Name:** OPTIMJACK  
**Year:** 2026  
**Attack Type:** Software Supply Chain Attack and Malicious JavaScript Injection  
**Incident Date:** November 16, 2026

## 10.1 What Is This Attack?

Optimizely is a software platform used by organizations to conduct website experimentation and personalization.

Companies use the platform to test website changes and analyze user behavior.

In November 2026, attackers exploited a weakness in the registration process associated with Optimizely Web Experimentation.

The attackers were able to introduce unauthorized JavaScript into projects belonging to some customers.

The incident became known as OPTIMJACK.

## 10.2 What Is JavaScript Injection?

JavaScript Injection occurs when unauthorized JavaScript code is introduced into a website or application.

For example, a website may load an external JavaScript file:

<script src="https://example.com/app.js"></script>

The browser downloads and executes the JavaScript contained in that file.

If the file or its source is compromised, unauthorized code may execute in visitors' browsers.

## 10.3 How Did the Attack Work?

According to public reporting:

1. Attackers exploited a weakness in the registration process.
2. They gained unauthorized access to certain customer projects.
3. They modified project JavaScript.
4. Websites using the affected integration delivered the modified code to visitors.
5. The malicious JavaScript executed in users' browsers.

## 10.4 What Could the Malicious JavaScript Do?

Security research described activities including:

- Attempts to steal payment information.
- Attempts to steal cookies.
- Cryptocurrency wallet address manipulation.
- Delivery of additional malicious code.

This incident demonstrates that even trusted third-party services can become a source of web application compromise.

## 10.5 Prevention Methods

Organizations should:

1. Limit the use of external JavaScript.
2. Review third-party scripts.
3. Implement Content Security Policy (CSP).
4. Use Subresource Integrity (SRI) where appropriate.
5. Monitor changes to JavaScript files.
6. Restrict access to administrative dashboards.
7. Regularly review software dependencies.

## 10.6 Relevance to Agricultural Marketplace

Our marketplace may use external JavaScript libraries for displaying products, processing forms, or communicating with APIs.

If an external script becomes compromised, malicious code may execute in users' browsers.

Possible consequences include:

- Exposure of form information.
- Unauthorized page modification.
- Redirecting users to malicious websites.
- Theft of sensitive information.

Therefore, external scripts, dependencies, and browser security policies must be reviewed.

---

# PART THREE: THREE SELECTED PRACTICAL SECURITY TESTS

The following three practical security tests are selected for the Agricultural Marketplace Frontend project.

The tests will be performed only on the authorized local development environment.

# PRACTICAL TEST 1: CROSS-SITE SCRIPTING (XSS)

## 1.1 Introduction

Cross-Site Scripting (XSS) is a web application vulnerability that allows attackers to inject unauthorized JavaScript into web pages viewed by other users.

XSS is particularly dangerous because it can affect the users who visit a vulnerable website.

## 1.2 Types of XSS

There are three major types of XSS:

**1. Stored XSS**

Stored XSS occurs when malicious content is saved in a database and later displayed to other users without proper sanitization.

Example:

A seller adds a product description containing unsafe HTML. When a customer visits the product page, the browser may execute the injected JavaScript.

**2. Reflected XSS**

Reflected XSS occurs when unsafe user input is immediately included in a server response.

For example, a website may display search terms without properly escaping them.

**3. DOM-Based XSS**

DOM-Based XSS occurs when client-side JavaScript handles unsafe data and inserts it into the webpage in an insecure way.

## 1.3 How Does XSS Work?

A typical Stored XSS attack follows these stages:

1. An attacker identifies a vulnerable input field.
2. The attacker submits malicious content.
3. The application stores the content.
4. Another user visits the affected page.
5. The browser interprets the unsafe content.
6. Unauthorized JavaScript may execute.

## 1.4 Practical Scenario in Agricultural Marketplace

Our marketplace may contain several input fields:

- Product Name.
- Product Description.
- Product Category.
- Product Reviews.
- Search Fields.

For example, an attacker may attempt to submit the following harmless laboratory test:

<img src=x onerror=alert('XSS Test')>

If the application executes the JavaScript instead of safely displaying the input, this may indicate an XSS vulnerability.

This test must be performed only in the local test environment.

## 1.5 Tools Required

- Google Chrome.
- Browser Developer Tools.
- OWASP ZAP.
- Visual Studio Code.
- Local development environment.

## 1.6 Testing Procedure

Step 1: Start the Agricultural Marketplace application.

Step 2: Open the product creation page.

Step 3: Identify the product description input field.

Step 4: Enter the harmless XSS test string.

Step 5: Submit the product.

Step 6: Open the product details page.

Step 7: Observe whether the browser executes the test code or displays it as text.

Step 8: Inspect the relevant frontend code.

## 1.7 Security Fix

React normally escapes text inserted through JSX expressions.

A safer implementation is:

```jsx
function ProductDescription({ description }) {
  return <p>{description}</p>;
}
```

Developers should avoid inserting untrusted HTML using dangerouslySetInnerHTML.

If HTML rendering is required, an appropriate HTML sanitization library should be used.

## 1.8 Expected Results

Before fixing the vulnerability, unsafe content may execute in the browser.

After implementing the appropriate security measures, the browser should display the content safely without executing unauthorized JavaScript.

## 1.9 Conclusion

XSS demonstrates the importance of input handling and output encoding in web applications.

The Agricultural Marketplace should safely process product descriptions, reviews, search terms, and other user-generated content.

---

# PRACTICAL TEST 2: IDOR AND BROKEN ACCESS CONTROL

## 2.1 Introduction

IDOR stands for Insecure Direct Object Reference.

It is a web security vulnerability that occurs when an application allows users to access resources without properly checking whether they have permission.

For example, a customer may attempt to access another customer's private order by changing an order ID.

## 2.2 How Does IDOR Work?

Consider two users:

User A owns Order 101.

User B owns Order 102.

The application provides an API endpoint:

GET /api/orders/101

If User B can access Order 101 without authorization, the application may have an IDOR vulnerability.

## 2.3 Authentication vs Authorization

These two concepts are fundamental to web security.

**Authentication:** Verifies who the user is.

**Authorization:** Determines what the authenticated user is allowed to do.

A user may successfully log in but still be unauthorized to access another user's information.

## 2.4 Practical Scenario in Agricultural Marketplace

Our marketplace may contain:

- Customer accounts.
- Seller accounts.
- Product records.
- Customer orders.
- Seller information.

We will create two test accounts.

**User A:** Creates a test order.

**User B:** Attempts to access User A's order.

The application should reject the unauthorized request.

## 2.5 Tools Required

- Postman.
- Google Chrome Developer Tools.
- Local backend API.
- Test user accounts.

## 2.6 Testing Procedure

Step 1: Create User A and User B.

Step 2: Log in as User A.

Step 3: Create a test order.

Step 4: Record the order ID.

Step 5: Log out and log in as User B.

Step 6: Attempt to access User A's order through the authorized local API.

Step 7: Observe the server response.

Step 8: Check whether the backend verifies order ownership.

## 2.7 Security Fix

Authorization must be enforced on the backend.

Example using Node.js and Express:

```javascript
app.get("/api/orders/:id", authenticate, async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({
      message: "Order not found"
    });
  }

  if (
    order.userId.toString() !== req.user.id &&
    req.user.role !== "admin"
  ) {
    return res.status(403).json({
      message: "Access denied"
    });
  }

  res.json(order);
});
```

This is an educational example and must be adapted to the actual authentication and database structure.

## 2.8 Expected Results

Before fixing the vulnerability, an unauthorized user may be able to access another user's information.

After implementing proper authorization, the server should reject unauthorized requests.

Expected HTTP responses may include:

- 200 OK: Authorized access.
- 403 Forbidden: Access denied.
- 404 Not Found: Resource does not exist.

## 2.9 Conclusion

IDOR demonstrates why authentication alone is not sufficient.

Every sensitive resource must have server-side authorization checks.

In the Agricultural Marketplace, customers must only access their own private orders, while sellers must only manage resources they are authorized to control.

---

# PRACTICAL TEST 3: SOFTWARE SUPPLY CHAIN SECURITY

## 3.1 Introduction

A Software Supply Chain Attack occurs when attackers compromise software dependencies, packages, development tools, or trusted software providers.

Modern web applications depend on external libraries and packages.

For example, a React application may use:

- Axios.
- React Router.
- Authentication libraries.
- UI component libraries.
- Other npm packages.

If one of these dependencies contains a known vulnerability or malicious code, the application may become exposed.

## 3.2 Types of Software Supply Chain Attacks

**1. Vulnerable Dependencies**

A software package contains a known security vulnerability.

**2. Malicious Packages**

An attacker creates a package containing malicious code.

**3. Dependency Confusion**

An attacker exploits package naming or dependency resolution to cause an unintended package to be installed.

**4. Compromised Maintainer Accounts**

An attacker compromises a trusted package maintainer's account and publishes malicious package updates.

## 3.3 How Does This Attack Work?

A typical software supply chain attack may involve:

1. Targeting a popular software package.
2. Compromising the package or its distribution process.
3. Publishing or distributing malicious or vulnerable code.
4. Developers installing the affected package.
5. The application using the compromised dependency.
6. Sensitive information or systems becoming exposed.

## 3.4 Practical Scenario in Agricultural Marketplace

Our project may use multiple npm packages.

We will examine the dependencies listed in:

package.json

and:

package-lock.json

These files help identify the packages and versions used by the project.

## 3.5 Tools Required

- Node.js.
- npm.
- Visual Studio Code.
- Terminal.
- npm audit.

## 3.6 Testing Procedure

First, create a backup of the project.

Open the project directory in the terminal.

Install the dependencies:

```bash
npm install
```

Check for known vulnerabilities:

```bash
npm audit
```

Check outdated dependencies:

```bash
npm outdated
```

Review the dependency tree:

```bash
npm ls
```

## 3.7 Understanding npm Audit Results

npm audit reports known vulnerabilities in project dependencies.

Common severity levels include:

| Severity | Meaning |
|---|---|
| Low | Low security risk |
| Moderate | Medium security risk |
| High | High security risk |
| Critical | Critical security risk |

The report may include:

- Package name.
- Vulnerability description.
- Affected versions.
- Available patched versions.
- Dependency path.

## 3.8 Security Fix

Possible remediation steps include:

1. Updating vulnerable packages.
2. Removing unnecessary dependencies.
3. Reviewing package sources.
4. Checking dependency versions.
5. Reviewing package-lock.json changes.
6. Running application tests.
7. Repeating npm audit.

The command below may fix some compatible dependency vulnerabilities:

```bash
npm audit fix
```

However, it should only be used after reviewing the proposed changes and creating a backup.

## 3.9 Expected Results

Before remediation, npm audit may report vulnerable dependencies.

After appropriate updates, the number of reported vulnerabilities may decrease.

The final result must be verified using npm audit and application testing.

## 3.10 Conclusion

Software supply chain security is important because modern applications depend on many external packages.

The Agricultural Marketplace project should use trusted dependencies, updated package versions, and regular security checks.

---

# PART FOUR: COMPARISON OF THE THREE PRACTICAL TESTS

| Security Test | Main Security Area | Main Risk |
|---|---|---|
| XSS | Input and output security | Unauthorized JavaScript execution |
| IDOR | Authentication and authorization | Unauthorized data access |
| Supply Chain | Dependency security | Vulnerable or malicious packages |

These three tests cover different areas of web security.

XSS focuses on browser-side security.

IDOR focuses on user permissions and access control.

Supply Chain Security focuses on software dependencies and third-party packages.

---

# PART FIVE: TOOLS AND LEARNING RESOURCES

The following tools and resources can help with the practical implementation of this research.

## 1. OWASP

OWASP is an international organization that provides web application security guidance and standards.

Website: https://owasp.org/www-project-top-ten/

## 2. PortSwigger Web Security Academy

PortSwigger provides free practical web security training and laboratory exercises.

It includes topics such as:

- Cross-Site Scripting.
- Access Control.
- Authentication.
- SQL Injection.
- Server-Side Request Forgery.

Website: https://portswigger.net/web-security

## 3. OWASP ZAP

OWASP ZAP is a security testing tool used to identify vulnerabilities in web applications.

Website: https://www.zaproxy.org/

## 4. Postman

Postman is used to test APIs and inspect HTTP requests and responses.

Website: https://www.postman.com/

## 5. npm Audit

npm audit is used to identify known vulnerabilities in npm dependencies.

Documentation: https://docs.npmjs.com/cli/v11/commands/npm-audit

---

# PART SIX: CONCLUSION

Cybersecurity is essential for protecting modern web applications, organizations, and users.

The ten cybersecurity incidents discussed in this research demonstrate that attackers use different techniques, including social engineering, unauthorized access, ransomware, supply chain compromise, authentication bypass, and software vulnerabilities.

These incidents also demonstrate that cybersecurity is not limited to protecting passwords. It includes protecting databases, software dependencies, user permissions, network infrastructure, and service availability.

For the Agricultural Marketplace project, three practical security areas have been selected:

1. Cross-Site Scripting (XSS).
2. Insecure Direct Object Reference (IDOR) and Broken Access Control.
3. Software Supply Chain Security.

These practical tests will help identify potential security weaknesses, implement appropriate security improvements, and evaluate the effectiveness of those improvements.

The final objective is to develop a more secure Agricultural Marketplace application in which customer information is protected, user permissions are correctly enforced, and software dependencies are regularly reviewed.

**Important:** The practical results must be based on actual tests performed on the project. No vulnerability should be reported as confirmed unless it has been successfully reproduced and documented.

---

# REFERENCES

1. OWASP Foundation – OWASP Top 10: https://owasp.org/www-project-top-ten/

2. PortSwigger Web Security Academy: https://portswigger.net/web-security

3. OWASP ZAP: https://www.zaproxy.org/

4. npm Audit Documentation: https://docs.npmjs.com/cli/v11/commands/npm-audit

5. Google Threat Intelligence – Salesloft/Drift Incident: https://cloud.google.com/blog/topics/threat-intelligence

6. UK National Cyber Security Centre: https://www.ncsc.gov.uk/

7. Cisco Security Advisories: https://sec.cloudapps.cisco.com/security/center/publicationListing.x

8. Fortinet Product Security Advisories: https://www.fortiguard.com/psirt

9. Instructure Security Updates: https://www.instructure.com/

10. Optimizely Security Updates: https://www.optimizely.com/

11. Cyber Security Monitoring Centre: https://www.thecmc.org.uk/

12. CISA – Cybersecurity Advisories: https://www.cisa.gov/news-events/cybersecurity-advisories
