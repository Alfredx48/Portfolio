import { RADIUS, clampToBounds } from './simulation';
const portalPoints = (size) => [
	{ x: size.width * 0.25, y: size.height * 0.52 },
	{ x: size.width * 0.75, y: size.height * 0.52 },
];
const portalRadius = (size) => Math.max(RADIUS * 1.8, Math.min(size.width, size.height) * 0.065);
export const paintPortals = (ctx, size) => {
	ctx.save();
	portalPoints(size).forEach((point, i) => {
		ctx.beginPath();
		ctx.arc(point.x, point.y, portalRadius(size), 0, Math.PI * 2);
		ctx.fillStyle = i ? '#a78bfa22' : '#4fd1c522';
		ctx.fill();
		ctx.strokeStyle = i ? '#c4b5fd' : '#4fd1c5';
		ctx.lineWidth = 3;
		ctx.setLineDash([7, 5]);
		ctx.stroke();
		ctx.font = 'bold 13px system-ui';
		ctx.fillStyle = i ? '#c4b5fd' : '#4fd1c5';
		ctx.fillText(i ? 'B' : 'A', point.x, point.y);
	});
	ctx.restore();
};
export const teleport = (entities, size, portalCooldown, simTime) => {
	const points = portalPoints(size),
		radius = portalRadius(size);
	let moved = 0;
	for (const entity of entities) {
		if ((portalCooldown.get(entity) || 0) > simTime) continue;
		const entered = points.findIndex((point) => Math.hypot(entity.x - point.x, entity.y - point.y) <= radius * 0.72);
		if (entered < 0) continue;
		const exit = points[1 - entered],
			speed = Math.hypot(entity.vx, entity.vy) || 1;
		entity.x = exit.x + (entity.vx / speed) * (radius + RADIUS);
		entity.y = exit.y + (entity.vy / speed) * (radius + RADIUS);
		portalCooldown.set(entity, simTime + 0.8);
		moved++;
	}

	clampToBounds(entities, size.width, size.height);
	return moved;
};
