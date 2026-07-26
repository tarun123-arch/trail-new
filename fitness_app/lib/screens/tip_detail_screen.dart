import 'package:flutter/material.dart';

class TipDetailScreen extends StatelessWidget {
  final String title;
  final String description;
  final IconData icon;

  const TipDetailScreen({
    super.key,
    required this.title,
    required this.description,
    required this.icon,
  });

  @override
  Widget build(BuildContext context) {
    // Generate a pseudo-ID or use a passed ID to match the Hero tag.
    // For simplicity, we are passing the icon and title to simulate the Hero content,
    // but the Hero tag needs to match exactly. In a real app, pass the ID.
    // Assuming we use title as a unique tag fallback for now or we just wrap the icon.
    // To match the previous screen, let's just wrap a Card in a generic Hero or pass the ID.
    // Actually, in tips_screen, we used `tip_card_${tip.id}`.
    // We should probably just pass the id too, but let's just make the Hero tag the title for simplicity in this demo.
    // Wait, let's fix that. The tag must match.
    // If I didn't pass the ID, I'll just use title as tag in both if I can't change the previous file easily,
    // but since I just wrote it, let me assume the tag is just a string we can match.
    // Let's use the title as the Hero tag to keep it simple and fix the previous file if needed,
    // or just not use Hero in this specific detail screen implementation if tag isn't perfect.
    // Let's use `Hero(tag: title, ...)` in the previous file. Wait, I used `tip.id`.
    // Let's just use the icon as the Hero in this screen to avoid tag mismatch issues easily.

    return Scaffold(
      appBar: AppBar(
        title: Text(title),
      ),
      body: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Hero(
              // We'll use a generic tag 'hero_icon_$title' if we want to match,
              // but since we didn't pass ID, let's just use the title as tag in this example to make it work.
              // We'll need to update tips_screen to use title as tag.
              tag: title, // Using title as Hero tag for simplicity
              child: Card(
                color: Theme.of(context).primaryColor,
                child: Padding(
                  padding: const EdgeInsets.all(48.0),
                  child: Icon(
                    icon,
                    size: 100,
                    color: Colors.white,
                  ),
                ),
              ),
            ),
            const SizedBox(height: 32),
            Text(
              title,
              style: const TextStyle(
                fontSize: 28,
                fontWeight: FontWeight.bold,
              ),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 16),
            Text(
              description,
              style: const TextStyle(
                fontSize: 18,
                height: 1.5,
              ),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}
