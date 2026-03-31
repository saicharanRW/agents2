import type { OfficeLayout } from '../types.js';
import { OfficeState } from './officeState.js';

export class RoomManager {
  rooms: Map<string, OfficeState> = new Map();
  currentRoomId: string = 'default';
  /** Maps agent ID → room ID for routing operations to the correct room */
  agentRoomMap: Map<number, string> = new Map();
  /** Stored layout so new rooms get the correct layout */
  private savedLayout: OfficeLayout | null = null;
  private onChange: (() => void) | null = null;

  constructor() {
    this.rooms.set('default', new OfficeState());
  }

  /** Register a callback for when rooms or current room changes (triggers React re-render) */
  setOnChange(cb: () => void): void {
    this.onChange = cb;
  }

  private notify(): void {
    this.onChange?.();
  }

  getCurrentRoom(): OfficeState {
    return this.getRoom(this.currentRoomId);
  }

  getRoom(roomId: string): OfficeState {
    if (!this.rooms.has(roomId)) {
      const os = new OfficeState(this.savedLayout ?? undefined);
      this.rooms.set(roomId, os);
      this.notify();
    }
    return this.rooms.get(roomId)!;
  }

  switchRoom(roomId: string): void {
    if (!this.rooms.has(roomId)) {
      this.getRoom(roomId); // creates the room with correct layout
    }
    if (this.currentRoomId !== roomId) {
      this.currentRoomId = roomId;
      this.notify();
    }
  }

  getRoomIds(): string[] {
    return Array.from(this.rooms.keys());
  }

  /** Get the OfficeState for a specific agent based on its room assignment */
  getOfficeStateForAgent(agentId: number): OfficeState {
    const roomId = this.agentRoomMap.get(agentId) ?? 'default';
    return this.getRoom(roomId);
  }

  /** Assign an agent to a specific room (creates room if needed) */
  assignAgentToRoom(agentId: number, roomId: string): void {
    this.agentRoomMap.set(agentId, roomId);
    // Ensure the room exists
    this.getRoom(roomId);
  }

  /** Remove agent from room tracking */
  removeAgentFromRoom(agentId: number): void {
    this.agentRoomMap.delete(agentId);
  }

  /** Store the current layout and apply it to all existing rooms */
  setLayoutAndRebuildAll(layout: OfficeLayout): void {
    this.savedLayout = layout;
    for (const os of this.rooms.values()) {
      os.rebuildFromLayout(layout);
    }
  }

  /** Get the stored layout (used for editor) */
  getSavedLayout(): OfficeLayout | null {
    return this.savedLayout;
  }
}
