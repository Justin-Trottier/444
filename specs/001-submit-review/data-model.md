# Data Model: Submit Review (Paper Evaluation)

## Entities

### Review

- **Description**: A referee's evaluation for a specific paper.
- **Key Fields**:
  - `review_id` (unique identifier)
  - `paper_id` (references Paper)
  - `referee_id` (references Referee)
  - `ratings` (required numeric scores; range 1-5 per question)
  - `comments_to_author` (required text)
  - `comments_to_editor` (optional text, if present in form)
  - `status` (enum: `submitted`)
  - `submitted_at` (timestamp)
- **Validation Rules**:
  - All required rating fields must be present and within range.
  - Required text fields must be non-empty.
  - Text fields must not contain markup or script content; normal punctuation allowed.

### ReviewForm

- **Description**: The configured set of questions and fields used to capture a review.
- **Key Fields**:
  - `form_id` (unique identifier)
  - `questions` (list of rating and text prompts)
  - `required_fields` (set of required inputs)

### Paper

- **Description**: The manuscript under review.
- **Key Fields**:
  - `paper_id` (unique identifier)
  - `title`
  - `review_deadline` (date/time)

### Referee

- **Description**: The reviewer assigned to evaluate papers.
- **Key Fields**:
  - `referee_id` (unique identifier)
  - `name`

### Editor

- **Description**: The recipient of completed reviews.
- **Key Fields**:
  - `editor_id` (unique identifier)
  - `name`

## Relationships

- A **Paper** has many **Reviews**.
- A **Referee** can submit many **Reviews** but only one per **Paper**.
- A **Review** belongs to one **Paper** and one **Referee**.
- A **ReviewForm** applies to a **Paper** (or a conference-wide template).
- An **Editor** receives notifications for submitted **Reviews** on assigned **Papers**.

## State Transitions

- **Review**: `not_submitted` → `submitted` (final)
- No transitions are allowed after `submitted`.
